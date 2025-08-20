# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## AI Behavior Rules

- Never assume missing context. Ask questions if uncertain
- Never hallucinate libraries or functions – only use known, verified packages
- Always confirm file paths and module names exist before referencing them in code or tests

## Project Overview

This is a Node.js CSV filtering script that processes Google CSV data, extracting specific columns (name, location, phone, website) and removing duplicate entries based on the name field.

## Commands

### Running the Filter
```bash
npm run filter
# or directly:
node filter-csv.js
```

### Installing Dependencies
```bash
npm install
```

## Architecture

The project consists of a single script (`filter-csv.js`) that:
1. Reads `google.csv` using streaming to handle large files efficiently
2. Extracts columns 0 (name), 4 (location), 5 (phone), and 7 (website) from each row
3. Filters out duplicate entries based on the name field
4. Outputs the filtered data to `filtered.csv` with proper headers

## Key Implementation Details

- Uses `csv-parser` for reading CSV files without headers (`headers: false`)
- Uses `csv-writer` to create properly formatted output with headers
- Implements duplicate detection using array.some() to check for existing names
- Processes data in-memory (results array) before writing to output file