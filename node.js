module.exports = function(RED) {
    function RaidThabetNode(config) {
	RED.nodes.createNode(this,config);
	var node = this;
	node.on('input', function(msg) {
	    msg.payload = "Raid Thabet";
	    node.send(msg);
	});
    }
    RED.nodes.registerType("raidthabet",RaidThabetNode);
}
