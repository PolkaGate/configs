// Copyright 2017-2025 @polkadot/apps authors & contributors
// SPDX-License-Identifier: Apache-2.0

export default async function* chainEndpointReporter(source) {
  for await (const event of source) {
    if (event.type !== 'test:fail') {
      continue;
    }

    const { data } = event;
    const error = data.details?.error;
    const detail = error?.cause?.message || error?.message || [error?.failureType, error?.code].filter(Boolean).join(' / ') || 'No failure details available';

    yield `FAIL ${data.name}: ${detail}\n`;
  }
}
