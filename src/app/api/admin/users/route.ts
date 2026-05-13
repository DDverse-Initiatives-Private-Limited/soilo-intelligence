import { NextRequest, NextResponse } from 'next/server';
import { getAdminAuth } from '@/lib/firebase-admin';

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

async function verifyAdmin(req: NextRequest) {
  const token = req.headers.get('Authorization')?.replace('Bearer ', '');
  if (!token) return null;
  try {
    const decoded = await getAdminAuth().verifyIdToken(token);
    if (decoded.email !== ADMIN_EMAIL) return null;
    return decoded;
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  const admin = await verifyAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { users } = await getAdminAuth().listUsers(1000);
  return NextResponse.json({
    users: users.map(u => ({
      uid: u.uid,
      email: u.email,
      displayName: u.displayName,
      disabled: u.disabled,
      createdAt: u.metadata.creationTime,
      lastSignIn: u.metadata.lastSignInTime,
    })),
  });
}

export async function POST(req: NextRequest) {
  const admin = await verifyAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { email, password, displayName } = await req.json();
  if (!email || !password) return NextResponse.json({ error: 'Email and password required' }, { status: 400 });

  try {
    const user = await getAdminAuth().createUser({ email, password, displayName });
    return NextResponse.json({ uid: user.uid, email: user.email });
  } catch (err: unknown) {
    return NextResponse.json({ error: (err as { message?: string }).message || 'Failed to create user' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const admin = await verifyAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { uid } = await req.json();
  if (!uid) return NextResponse.json({ error: 'UID required' }, { status: 400 });

  if (admin.uid === uid) return NextResponse.json({ error: 'Cannot delete yourself' }, { status: 400 });

  await getAdminAuth().deleteUser(uid);
  return NextResponse.json({ success: true });
}

export async function PATCH(req: NextRequest) {
  const admin = await verifyAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { uid, password, disabled } = await req.json();
  if (!uid) return NextResponse.json({ error: 'UID required' }, { status: 400 });

  const updates: { password?: string; disabled?: boolean } = {};
  if (password) updates.password = password;
  if (typeof disabled === 'boolean') updates.disabled = disabled;

  await getAdminAuth().updateUser(uid, updates);
  return NextResponse.json({ success: true });
}
