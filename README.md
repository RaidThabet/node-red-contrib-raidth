# node-red-contrib-raidth

A minimal Node-RED contrib package used to experiment with custom node development. It registers a single node type, `raidthabet`, which overwrites the incoming message payload with a fixed string and passes the message on.

## Node: `raidthabet`

| Property | Value |
| --- | --- |
| Category | `function` |
| Inputs | 1 |
| Outputs | 1 |
| Configurable options | `name` (optional, used as the node label) |

### Behavior

On every input message the node sets:

```js
msg.payload = "Raid Thabet";
```

and sends the message to its single output. Any previous `payload` is discarded; all other properties of `msg` are preserved.

> Note: the help text in `node.html` is currently copied from another node and describes a lower-case conversion, which does not reflect what this node actually does.

## Installation

### From npm (once published)

```bash
cd ~/.node-red
npm install node-red-contrib-raidth
```

### From a local clone

```bash
cd ~/.node-red
npm install /path/to/node-red-contrib-raidth
```

Then restart Node-RED. The node appears in the palette under the **function** category as **raidthabet**.

## Project structure

```
node-red-contrib-raidth/
├── package.json   # npm metadata + "node-red" section mapping node types to files
├── node.js        # runtime implementation (RED.nodes.registerType)
├── node.html      # editor definition: palette, config form, help text
└── LICENSE        # Apache-2.0
```

The `node-red` field in `package.json` tells Node-RED which file implements each node type:

```json
"node-red": {
  "nodes": {
    "raidthabet": "node.js"
  }
}
```

## Development

Node-RED nodes need no build step: edit `node.js` / `node.html` and restart Node-RED to pick up the changes.

To test the package without leaving your Node-RED user directory, install it from the local path shown above (or symlink the folder into `~/.node-red/node_modules`).

There is currently no test suite (`npm test` exits with an error).

## License

Apache-2.0 — see [LICENSE](LICENSE).
