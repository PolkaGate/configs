// Copyright 2017-2025 @polkadot/apps authors & contributors
// SPDX-License-Identifier: Apache-2.0

export default async function* chainEndpointReporter(source) {
  let endpointTestsEnqueued = false;
  const startupStderr = [];

  for await (const event of source) {
    if (event.type === 'test:enqueue' && event.data.name.includes(' @ wss://')) {
      endpointTestsEnqueued = true;

      continue;
    }

    if (event.type === 'test:stderr' && !endpointTestsEnqueued) {
      startupStderr.push(event.data.message);

      continue;
    }

    if (event.type !== 'test:fail') {
      continue;
    }

    const { data } = event;
    const error = data.details?.error;
    const detail = error?.cause?.message || error?.message || [error?.failureType, error?.code].filter(Boolean).join(' / ') || 'No failure details available';

    yield `FAIL ${data.name}: ${detail}\n`;

    if (!endpointTestsEnqueued && startupStderr.length) {
      yield `Startup output:\n${startupStderr.join('')}`;

      startupStderr.length = 0;
    }
  }
}
