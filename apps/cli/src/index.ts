#!/usr/bin/env bun
import { defineCommand, runMain } from "citty";

const main = defineCommand({
  meta: {
    name: "omni-drop",
    description: "CLI for ingesting dropshipping product data",
  },
  subCommands: {
    ingest: defineCommand({
      meta: {
        name: "ingest",
        description: "Ingest products from a supplier",
      },
      args: {
        supplier: {
          type: "positional",
          description: "Supplier name to ingest from",
          required: true,
        },
      },
      async run({ args }) {
        console.log(`Ingesting from supplier: ${args.supplier}`);
      },
    }),
  },
  async run() {
    console.log("omni-drop CLI — use a subcommand");
  },
});

runMain(main);