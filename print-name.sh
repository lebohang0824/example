#!/usr/bin/env bash

# ShellNameScript
# Description: A shell script written in bash to print a name.
# Version: 0.0.1

set -o errexit
set -o nounset
set -o pipefail

readonly SCRIPT_NAME="${0##*/}"

if (( $# == 0 )); then
  printf 'Error: Name is required.\nUsage: %s <Name>\n' "$SCRIPT_NAME" >&2
  exit 1
fi

if (( $# != 1 )) || [[ -z "$1" ]]; then
  printf 'Error: Name must be a single, non-empty string.\nUsage: %s <Name>\n' "$SCRIPT_NAME" >&2
  exit 2
fi

printf '%s\n' "$1"
