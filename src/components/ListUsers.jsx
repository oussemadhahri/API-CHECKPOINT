import axios from 'axios';
import React from 'react'
import User from './User';
import { useEffect } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import PropTypes from 'prop-types';


const ListUsers = () => {
    const [users, setUsers] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get('https://jsonplaceholder.typicode.com/users');
                setUsers(response.data);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        }
        fetchUsers();
    }, []);
    return (
        <section className="list-users">
                <div className="list-users__intro">
                        <p className="eyebrow">Community</p>
                        <h1>Active members</h1>
                        <p className="tagline">Fresh profiles pulled from JSONPlaceholder so you can preview a richer directory layout.</p>
                </div>
                <div className="user-grid">
                        {loading ? (
                            <div style={{gridColumn: '1/-1', display:'flex',justifyContent:'center',padding:'2rem'}}>
                                <Spinner animation="border" role="status">
                                  <span className="visually-hidden">Loading...</span>
                                </Spinner>
                            </div>
                        ) : error ? (
                            <div style={{gridColumn: '1/-1', color:'crimson', padding:'1rem'}}>Error loading users: {error.message}</div>
                        ) : (
                            users.map((user) => (
                                <User key={user.id} user={user} />
                            ))
                        )}
                </div>
        </section>
    )
}

export default ListUsers

ListUsers.propTypes = {};