export const submitLead = async (data) => {
  // Use the Vercel Serverless Function proxy to bypass browser CORS blocks
  const endpoint = '/api/submit';

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        full_name: data.fullName,
        email: data.email,
        phone_number: data.phoneNumber,
        company_name: data.companyName || '',
        message: data.message || '',
      }),
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    throw new Error(error.message || 'Failed to submit the form');
  }
};
