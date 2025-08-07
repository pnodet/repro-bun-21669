#!/usr/bin/env node

// Node.js version - identical logic to index.ts for comparison
// This version should work correctly with Java process managers

process.stdin.on('data', (chunk) => {
  const input = chunk.toString().trim();
  
  try {
    const message = JSON.parse(input);
    
    if (message.body.type === 'init') {
      const response = {
        src: message.dest,
        dest: message.src,
        body: {
          msg_id: 1,
          type: 'init_ok',
          in_reply_to: message.body.msg_id,
        },
      };
      process.stdout.write(JSON.stringify(response) + '\n');
    } else if (message.body.type === 'echo') {
      const response = {
        src: message.dest,
        dest: message.src,
        body: {
          msg_id: 2,
          type: 'echo_ok',
          echo: message.body.echo,
          in_reply_to: message.body.msg_id,
        },
      };
      process.stdout.write(JSON.stringify(response) + '\n');
    }
  } catch (e) {
    // Ignore JSON parse errors
  }
});

process.stdin.resume();