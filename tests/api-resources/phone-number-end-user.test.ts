// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Roark from '@roarkanalytics/sdk';

const client = new Roark({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource phoneNumberEndUser', () => {
  test('create: only required params', async () => {
    const responsePromise = client.phoneNumberEndUser.create({
      address: { city: 'Valletta', postalCode: 'VLT 1117', street: 'x' },
      country: 'MT',
      documents: [
        { contentType: 'application/pdf', filename: 'x', kind: 'PASSPORT', uploadKey: 'x' },
        { contentType: 'application/pdf', filename: 'x', kind: 'PASSPORT', uploadKey: 'x' },
      ],
      identity: { contactPhone: '+35621234567', firstName: 'x', lastName: 'x', type: 'PERSON' },
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await client.phoneNumberEndUser.create({
      address: { city: 'Valletta', postalCode: 'VLT 1117', street: 'x', building: 'x' },
      country: 'MT',
      documents: [
        { contentType: 'application/pdf', filename: 'x', kind: 'PASSPORT', uploadKey: 'x' },
        { contentType: 'application/pdf', filename: 'x', kind: 'PASSPORT', uploadKey: 'x' },
      ],
      identity: {
        contactPhone: '+35621234567',
        firstName: 'x',
        lastName: 'x',
        type: 'PERSON',
        companyName: 'x',
      },
    });
  });

  test('createDocumentUpload: only required params', async () => {
    const responsePromise = client.phoneNumberEndUser.createDocumentUpload({
      byteSize: 482113,
      contentType: 'application/pdf',
      filename: 'passport.pdf',
      kind: 'PASSPORT',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('createDocumentUpload: required and optional params', async () => {
    const response = await client.phoneNumberEndUser.createDocumentUpload({
      byteSize: 482113,
      contentType: 'application/pdf',
      filename: 'passport.pdf',
      kind: 'PASSPORT',
    });
  });

  test('get: only required params', async () => {
    const responsePromise = client.phoneNumberEndUser.get({ country: 'MT' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('get: required and optional params', async () => {
    const response = await client.phoneNumberEndUser.get({ country: 'MT' });
  });
});
