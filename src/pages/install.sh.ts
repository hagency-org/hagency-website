import type { APIRoute } from 'astro';
import { desktopRelease } from '@/data/site';

export const GET: APIRoute = () => {
  const armAsset = desktopRelease.assets.find(a => a.platform === 'macos' && a.arch === 'ARM64');
  const x64Asset = desktopRelease.assets.find(a => a.platform === 'macos' && a.arch === 'x86-64');

  const armUrl = armAsset?.url ?? '';
  const armSha = armAsset?.digest?.replace(/^sha256:/, '') ?? '';
  const x64Url = x64Asset?.url ?? '';
  const x64Sha = x64Asset?.digest?.replace(/^sha256:/, '') ?? '';

  const script = `#!/usr/bin/env bash
# Official Hagency Desktop macOS installer (https://hagency.org/install.sh)
# Downloads the verified release DMG, validates its SHA-256 checksum, and
# installs Hagency Desktop.app into /Applications without browser quarantine prompts.

set -euo pipefail

REPO="hagency-org/hagency-desktop"
DEFAULT_TAG="${desktopRelease.tag}"
DEFAULT_ARM64_URL="${armUrl}"
DEFAULT_ARM64_SHA256="${armSha}"
DEFAULT_X64_URL="${x64Url}"
DEFAULT_X64_SHA256="${x64Sha}"

TAG="\${HAGENCY_VERSION:-\$DEFAULT_TAG}"
APP_NAME="Hagency Desktop.app"

info()  { printf '\\033[1;36m==>\\033[0m %s\\n' "\$*"; }
error() { printf '\\033[1;31mError:\\033[0m %s\\n' "\$*" >&2; exit 1; }

if [[ "\$(uname -s)" != "Darwin" ]]; then
  error "This installer is for macOS. Download Windows/Linux packages at https://hagency.org/en/downloads/"
fi

ARCH_RAW="\$(uname -m)"
case "\$ARCH_RAW" in
  arm64|aarch64)
    ASSET_NAME="hagency-desktop-macos-arm64.dmg"
    PINNED_URL="\$DEFAULT_ARM64_URL"
    PINNED_SHA256="\$DEFAULT_ARM64_SHA256"
    ;;
  x86_64)
    ASSET_NAME="hagency-desktop-macos-amd64.dmg"
    PINNED_URL="\$DEFAULT_X64_URL"
    PINNED_SHA256="\$DEFAULT_X64_SHA256"
    ;;
  *)
    error "Unsupported macOS architecture: \$ARCH_RAW"
    ;;
esac

if [[ "\$TAG" == "\$DEFAULT_TAG" ]]; then
  if [[ -z "\$PINNED_URL" ]]; then
    error "Hagency Desktop \$TAG does not publish a prebuilt macOS installer for \$ARCH_RAW (Apple Silicon arm64 is required)."
  fi
  DOWNLOAD_URL="\$PINNED_URL"
  EXPECTED_SHA256="\$PINNED_SHA256"
else
  BASE_URL="https://github.com/\$REPO/releases/download/\$TAG"
  DOWNLOAD_URL="\$BASE_URL/\$ASSET_NAME"
  EXPECTED_SHA256=""
fi

if [[ -n "\${HAGENCY_INSTALL_DIR:-}" ]]; then
  INSTALL_DIR="\$HAGENCY_INSTALL_DIR"
elif [[ -w "/Applications" ]]; then
  INSTALL_DIR="/Applications"
else
  INSTALL_DIR="\$HOME/Applications"
  mkdir -p "\$INSTALL_DIR"
fi

DEST_APP="\$INSTALL_DIR/\$APP_NAME"
is_desktop_ui_running() {
  [[ -d "\$DEST_APP" ]] || return 1
  ps -axo command= | awk -v bin="\$DEST_APP/Contents/MacOS/hagency" '
    index(\$0, bin) == 1 {
      rest = substr(\$0, length(bin) + 1)
      if (rest == "" || rest ~ /^[[:space:]]/) {
        sub(/^[[:space:]]+/, "", rest)
        if (rest !~ /^(daemon|guardian|--hagency-extract-document)([[:space:]]|\$)/) {
          found = 1
        }
      }
    }
    END { exit(found ? 0 : 1) }
  '
}

if is_desktop_ui_running && [[ "\${HAGENCY_FORCE:-0}" != "1" ]]; then
  error "Hagency Desktop is currently open. Please quit the app first (or set HAGENCY_FORCE=1)."
fi

WORK_DIR="\$(mktemp -d "\${TMPDIR:-/tmp}/hagency-install.XXXXXX")"
MNT_DIR="\$WORK_DIR/mnt"
DMG_FILE="\$WORK_DIR/\$ASSET_NAME"
MOUNTED=0

cleanup() {
  if [[ "\$MOUNTED" -eq 1 ]]; then
    hdiutil detach "\$MNT_DIR" -quiet -force >/dev/null 2>&1 || true
  fi
  rm -rf "\$WORK_DIR"
}
trap cleanup EXIT

info "Downloading Hagency Desktop \$TAG (\$ARCH_RAW)..."
curl -fL --retry 3 --progress-bar "\$DOWNLOAD_URL" -o "\$DMG_FILE"

if [[ -z "\$EXPECTED_SHA256" ]]; then
  SUMS_URL="https://github.com/\$REPO/releases/download/\$TAG/SHA256SUMS.txt"
  info "Fetching SHA256SUMS.txt for \$TAG..."
  curl -fsSL --retry 3 "\$SUMS_URL" -o "\$WORK_DIR/SHA256SUMS.txt"
  EXPECTED_SHA256="\$(awk -v f="\$ASSET_NAME" '\$2 == f || \$2 == ("*" f) { print \$1; exit }' "\$WORK_DIR/SHA256SUMS.txt")"
  [[ -n "\$EXPECTED_SHA256" ]] || error "Could not find checksum for \$ASSET_NAME in SHA256SUMS.txt"
fi

info "Verifying SHA-256 checksum..."
ACTUAL_SHA256="\$(shasum -a 256 "\$DMG_FILE" | awk '{print tolower(\$1)}')"
EXPECTED_LOWER="\$(printf '%s' "\$EXPECTED_SHA256" | tr '[:upper:]' '[:lower:]')"
if [[ "\$ACTUAL_SHA256" != "\$EXPECTED_LOWER" ]]; then
  error "SHA-256 mismatch! Expected \$EXPECTED_LOWER, got \$ACTUAL_SHA256"
fi

info "Mounting disk image and installing to \$DEST_APP..."
mkdir -p "\$MNT_DIR"
# cargo-packager embeds the Apache-2.0 license SLA in the DMG; accept it non-interactively
# so \`curl ... | bash\` does not block in \`more\` or fail on closed pipe stdin.
printf 'Y\\n' | PAGER=cat hdiutil attach -nobrowse -readonly -quiet -mountpoint "\$MNT_DIR" "\$DMG_FILE" >/dev/null
MOUNTED=1

SRC_APP="\$MNT_DIR/\$APP_NAME"
if [[ ! -d "\$SRC_APP" ]]; then
  SRC_APP="\$(find "\$MNT_DIR" -maxdepth 1 -name '*.app' -print -quit)"
fi
[[ -n "\$SRC_APP" && -d "\$SRC_APP" ]] || error "Could not find .app bundle inside disk image."

STAGE_APP="\$INSTALL_DIR/.hagency-desktop-staging.\$\$.app"
rm -rf "\$STAGE_APP"
ditto "\$SRC_APP" "\$STAGE_APP"
xattr -dr com.apple.quarantine "\$STAGE_APP" 2>/dev/null || true
rm -rf "\$DEST_APP"
mv "\$STAGE_APP" "\$DEST_APP"

info "Installed Hagency Desktop \$TAG to \$DEST_APP"
printf '    Launch from Applications / Spotlight, or run: open "%s"\\n' "\$DEST_APP"
`;

  return new Response(script, {
    headers: { 'Content-Type': 'text/x-shellscript; charset=utf-8' },
  });
};
