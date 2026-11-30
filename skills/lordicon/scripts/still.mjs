#!/usr/bin/env node
// A still SVG of Lordicon icons: the frame <lord-icon> shows before it plays, drawn by the same
// player (@lordicon/web) on a minimal DOM (jsdom), so it matches the animation exactly - in the
// state, colours and stroke given. For a placeholder inside <lord-icon> / <LordIcon>.
//
//   node still.mjs <icon.json>... [--state <name>] [--colors primary:#hex,secondary:#hex]
//                  [--stroke light|regular|bold] [--out <dir>]
//
// Writes <name>.still.svg next to each JSON (or into --out) - a name of its own, so it never
// overwrites an SVG of the icon downloaded on purpose. Ids are prefixed with the file name, so
// several stills can sit inline on one page.
//
// Nothing is added to the project. Run it from the project's root: @lordicon/web is taken from
// the project when it has it; it and jsdom are otherwise installed once, at exact versions and
// without install scripts, into the user's own cache folder (LORDICON_STILL_CACHE, default
// ~/.cache/lordicon-still), which must belong to the user and be writable by nobody else.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

/** The versions this script was checked against (identical to Chrome, pixel for pixel). */
const PACKAGES = { jsdom: 'jsdom@26.1.0', '@lordicon/web': '@lordicon/web@2.1.0' };

const STROKES = { light: 1, regular: 2, bold: 3, 1: 1, 2: 2, 3: 3 };

function parseArgs(argv) {
    const options = { files: [] };
    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === '--state') options.state = argv[++i];
        else if (arg === '--colors') options.colors = argv[++i];
        else if (arg === '--stroke') options.stroke = argv[++i];
        else if (arg === '--out') options.out = argv[++i];
        else if (arg === '--help' || arg === '-h') options.help = true;
        else if (arg.startsWith('--')) throw new Error(`Unknown option ${arg}`);
        else options.files.push(arg);
    }
    return options;
}

/** `primary:#e83a30,secondary:#0a7cff` → an object; a colour is any CSS colour the player takes. */
function parseColors(text) {
    if (!text) return undefined;
    return Object.fromEntries(
        text.split(',').map((pair) => {
            const at = pair.indexOf(':');
            if (at < 1) throw new Error(`Colours are name:value pairs, e.g. primary:#e83a30 (got "${pair}")`);
            return [pair.slice(0, at).trim(), pair.slice(at + 1).trim()];
        }),
    );
}

/** The entry file of an installed package, read from its package.json (import, then require). */
function entryOf(dir) {
    const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
    let entry = pkg.exports?.['.'] ?? pkg.exports ?? pkg.main ?? 'index.js';
    while (entry && typeof entry === 'object') entry = entry.import ?? entry.node ?? entry.require ?? entry.default;
    return join(dir, entry);
}

/**
 * The cache folder, created for the user alone. Code is loaded from it, so a folder someone else
 * owns or may write to (a shared temp folder, say) is refused.
 */
function ownCache() {
    const cache =
        process.env.LORDICON_STILL_CACHE ||
        join(process.env.XDG_CACHE_HOME || join(homedir(), '.cache'), 'lordicon-still');

    mkdirSync(cache, { recursive: true, mode: 0o700 });

    const stat = statSync(cache);
    const mine = typeof process.getuid !== 'function' || stat.uid === process.getuid();

    if (!mine || (process.platform !== 'win32' && stat.mode & 0o022)) {
        throw new Error(`The cache folder ${cache} must belong to you and be writable by nobody else.`);
    }

    return cache;
}

/**
 * Entry files of the packages, from the project (the working directory) when it has them,
 * otherwise from the cache folder - the missing ones installed there in one go, once.
 * @param packages - name → the exact version to install, e.g. { jsdom: 'jsdom@26.1.0' }.
 */
function locate(packages) {
    const fromProject = createRequire(join(process.cwd(), 'package.json'));
    const found = {};
    const missing = [];
    let cache;

    for (const [name, spec] of Object.entries(packages)) {
        try {
            found[name] = fromProject.resolve(name);
        } catch {
            cache ??= ownCache();
            const dir = join(cache, 'node_modules', ...name.split('/'));
            if (existsSync(join(dir, 'package.json'))) found[name] = entryOf(dir);
            else missing.push([name, spec]);
        }
    }

    if (missing.length) {
        mkdirSync(cache, { recursive: true });
        if (!existsSync(join(cache, 'package.json'))) writeFileSync(join(cache, 'package.json'), '{"private":true}');
        const specs = missing.map(([, spec]) => spec);
        console.error(`Installing ${specs.join(', ')} into ${cache} (once)...`);
        execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['install', '--prefix', cache, '--ignore-scripts', '--no-audit', '--no-fund', '--silent', ...specs], {
            stdio: 'inherit',
            shell: process.platform === 'win32',
        });
        for (const [name] of missing) found[name] = entryOf(join(cache, 'node_modules', ...name.split('/')));
    }

    return found;
}

/** The globals lottie's SVG renderer reaches for, from a jsdom window. */
function installDom(JSDOM) {
    const dom = new JSDOM('<!doctype html><div id="still"></div>', { pretendToBeVisual: true });
    const { window } = dom;
    globalThis.window = window;
    globalThis.document = window.document;
    for (const key of ['HTMLElement', 'SVGElement', 'Element', 'Node', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame']) {
        if (!(key in globalThis)) {
            const value = window[key];
            globalThis[key] = typeof value === 'function' && !/^[A-Z]/.test(key) ? value.bind(window) : value;
        }
    }
    if (!('navigator' in globalThis)) globalThis.navigator = window.navigator;
    return window.document;
}

/** Ids and their references prefixed, so stills inline on one page do not share clip paths. */
function prefixIds(svg, prefix) {
    return svg
        .replace(/\bid="([^"]+)"/g, `id="${prefix}-$1"`)
        .replace(/url\(#([^)]+)\)/g, `url(#${prefix}-$1)`)
        .replace(/\b(xlink:href|href)="#([^"]+)"/g, `$1="#${prefix}-$2"`);
}

async function main() {
    const options = parseArgs(process.argv.slice(2));

    if (options.help || !options.files.length) {
        console.log('Usage: node still.mjs <icon.json>... [--state <name>] [--colors primary:#hex,...] [--stroke light|regular|bold] [--out <dir>]');
        process.exit(options.help ? 0 : 1);
    }

    const stroke = options.stroke === undefined ? undefined : STROKES[options.stroke];
    if (options.stroke !== undefined && !stroke) throw new Error('--stroke is light, regular or bold');
    const colors = parseColors(options.colors);

    const entries = locate(PACKAGES);
    const { JSDOM } = createRequire(import.meta.url)(entries.jsdom);
    const document = installDom(JSDOM);
    const { Player } = await import(pathToFileURL(entries['@lordicon/web']).href);

    let failed = 0;

    for (const file of options.files) {
        const name = basename(file).replace(/\.json$/i, '');
        try {
            const data = JSON.parse(readFileSync(file, 'utf8'));
            const container = document.getElementById('still');
            container.replaceChildren();

            const player = new Player(container, data, {
                ...(options.state ? { state: options.state } : {}),
                ...(colors ? { colors } : {}),
                ...(stroke ? { stroke } : {}),
            });
            await player.readyPromise;

            const states = player.states.map((state) => state.name);
            if (options.state && !states.includes(options.state)) {
                throw new Error(`no state "${options.state}"; it has: ${states.join(', ')}`);
            }
            if (player.state?.startsWith('in-')) {
                throw new Error(`"${player.state}" is an entrance and starts from an empty frame: no still for it`);
            }
            const unknown = Object.keys(colors ?? {}).filter((color) => !(color in player.defaultColors));
            if (unknown.length) {
                console.error(`${name}: no colour named ${unknown.join(', ')}; it has: ${Object.keys(player.defaultColors).join(', ')}`);
            }

            // At rest an icon shows the first frame of its state: what the element shows before it plays.
            player.seek('start');

            const svg = container.querySelector('svg');
            svg.removeAttribute('style');
            const prefix = name.replace(/[^a-zA-Z0-9_-]/g, '-');
            const dir = options.out ?? dirname(file);
            mkdirSync(dir, { recursive: true });
            const target = join(dir, `${name}.still.svg`);
            writeFileSync(target, prefixIds(svg.outerHTML, prefix) + '\n');
            console.log(`${target}  (state ${player.state}${colors ? `, colours ${options.colors}` : ''}${stroke ? `, stroke ${options.stroke}` : ''})`);
            player.destroy();
        } catch (error) {
            failed++;
            console.error(`${name}: ${error.message}`);
        }
    }

    process.exit(failed ? 1 : 0);
}

main().catch((error) => {
    console.error(error.message);
    process.exit(1);
});
