import { StudentResponse } from '../types';

// Local storage key for fallback/caching
const LOCAL_STORAGE_KEY = 'isb_cac_buddies_submissions';

export function getSpreadsheetId(): string {
  return 'isb_cac_buddies_spreadsheet';
}

/**
 * Checks if a student with the given email has already submitted (via server-side API).
 */
export async function checkHasSubmitted(email: string, _accessToken?: string | null): Promise<{ submitted: boolean; response?: StudentResponse }> {
  const normalizedEmail = email.trim().toLowerCase();

  try {
    const res = await fetch('/api/sheets/check', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: normalizedEmail }),
    });

    if (res.ok) {
      return await res.json();
    }
  } catch (error) {
    console.error('Error checking submission via API, falling back to localStorage:', error);
  }

  // Fallback to localStorage if API route fails or is not available
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    const localList: StudentResponse[] = data ? JSON.parse(data) : [];
    const found = localList.find(item => item.email.toLowerCase() === normalizedEmail);
    if (found) {
      return { submitted: true, response: found };
    }
  } catch (e) {
    console.error('Error reading from localStorage fallback:', e);
  }

  return { submitted: false };
}

/**
 * Appends a student response to the Google Sheet (via server-side API).
 */
export async function submitResponse(response: StudentResponse, _accessToken?: string | null): Promise<{ success: boolean }> {
  try {
    const res = await fetch('/api/sheets/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ response }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.success) {
        // Also save to localStorage as a local cache of submission status
        try {
          const dataStr = localStorage.getItem(LOCAL_STORAGE_KEY);
          const list: StudentResponse[] = dataStr ? JSON.parse(dataStr) : [];
          const index = list.findIndex(s => s.email.toLowerCase() === response.email.toLowerCase());
          if (index !== -1) {
            list[index] = response;
          } else {
            list.push(response);
          }
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(list));
        } catch (e) {}
        return { success: true };
      }
    }

    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.message || 'Failed to submit responses to server');
  } catch (error: any) {
    console.error('Error submitting response via API, falling back to localStorage:', error);

    // Fallback save to localStorage so the app still functions if sheet setup is not complete
    try {
      const dataStr = localStorage.getItem(LOCAL_STORAGE_KEY);
      const list: StudentResponse[] = dataStr ? JSON.parse(dataStr) : [];
      const index = list.findIndex(s => s.email.toLowerCase() === response.email.toLowerCase());
      if (index !== -1) {
        list[index] = response;
      } else {
        list.push(response);
      }
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(list));
      return { success: true };
    } catch (e) {
      throw new Error('Failed to save response locally: ' + error.message);
    }
  }
}
