import { BasePlugin, PluginManifest, PluginTool } from "@phantasy/core";

export class UsheeshPlugin extends BasePlugin {
  readonly name = "sheesh";
  readonly version = "1.0.0";

  getManifest(): PluginManifest {
    return {
      name: this.name,
      version: this.version,
      description: "sheesh plugin for Phantasy",
      author: "Phantasy",
      license: "BUSL-1.1",
      repository: "https://github.com/phantasy-bot/plugin-sheesh",
    };
  }

  getTools(): PluginTool[] {
    return [];
  }

  async initialize(): Promise<void> {
    console.log("[UsheeshPlugin] Initialized");
  }
}

export default UsheeshPlugin;
