import { useDispatch, useSelector } from 'react-redux';
import { fetchData } from '../redux/async/fetchData';

export default function DataView() {
    const dispatch = useDispatch();
    const { items, loading, error } = useSelector((state) => state.data);

    return (
        <div>
            <h2>Posts</h2>

            <button onClick={() => dispatch(fetchData())}>
                Load Data
            </button>

            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}

            <ul>
                {items.map((p) => (
                    <li key={p.id}>{p.title}</li>
                ))}
            </ul>
        </div>
    );
}
