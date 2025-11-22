import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchData = createAsyncThunk(
    'data/fetchData',
    async () => {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        return await res.json();
    }
);
