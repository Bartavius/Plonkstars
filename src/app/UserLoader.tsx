'use client';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchCurrentUser } from '@/redux/userSlice';
import type { AppDispatch } from '@/redux/store';

export default function UserLoader() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // thunk condition skips guests / logged-out users
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  return null;
}
