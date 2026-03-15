import { BasePlugin, type PluginTool } from "@phantasy/agent/plugins";

export class SheeshPlugin extends BasePlugin {
  name = "sheesh";
  version = "2.0.0";
  description = "Sheesh ecosystem integration plugin for Phantasy companions.";

  protected displayName = "Sheesh";
  protected category = "social";
  protected tags = ["sheesh","community","social","companion"];
  protected permissions = ["internet"];
  protected workspace = "character" as const;
  protected extensionKind = "integration" as const;
  protected adminSurface =   {
    "tabId": "sheesh",
    "label": "Sheesh",
    "section": "character",
    "workspace": "character",
    "kind": "generic",
    "keywords": [
      "sheesh",
      "community",
      "social",
      "companion"
    ]
  } as const;
  protected configSchema =   {
    "type": "object",
    "properties": {
      "enabled": {
        "type": "boolean",
        "default": true
      }
    }
  };

  getTools(): PluginTool[] {
    return [];
  }
}

export default SheeshPlugin;
