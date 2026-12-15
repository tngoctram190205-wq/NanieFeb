/*
 * Bản chạy trên Vercel của form liên hệ (Vercel tự biến file này thành link /api/contact).
 * Trên máy thì server/index.js lo việc này, nên không cần sửa file này.
 */
import { handleContact } from '../server/mail.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Chỉ nhận POST.' });
  }
  const { status, body } = await handleContact(req.body || {});
  res.status(status).json(body);
}
