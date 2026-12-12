import {
	HocuspocusProviderWebsocket,
	type HocuspocusTransport,
} from "@hocuspocus/provider";
import test from "ava";

test("an invalid list of transports is refused", (t) => {
	const invalid: unknown[] = [
		[],
		["websocket", "carrier-pigeon"],
		// An empty slot, which `every` skips.
		new Array(1),
		"sse",
	];
	for (const transports of invalid) {
		t.throws(
			() =>
				new HocuspocusProviderWebsocket({
					url: "ws://127.0.0.1",
					transports: transports as HocuspocusTransport[],
				}),
			{ message: /transports must list/ },
		);
	}
});
