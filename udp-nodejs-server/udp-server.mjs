import dgram from 'dgram';

const PORT = 41234;
const HOST = '127.0.0.1';

const server = dgram.createSocket('udp4');

server.on('listening', () => {
	const address = server.address();
	console.log(`UDP Server listening on ${address.address}:${address.port}`);
});

server.on('message', (msg, rinfo) => {
	console.log(`Server got: ${msg} from ${rinfo.address}:${rinfo.port}`);
});

server.bind(PORT, HOST);
