import { useState, useEffect } from 'react';
import styles from './Repositorio.module.css';

const Repositorio = () => {

    const [repositorio, setRepositorio] = useState([]);

    useEffect(() => {
        fetch('https://api.github.com/users/LucasLBrito/repos')
            .then(res => res.json())
            .then(resJson => {
                setRepositorio(resJson);
            });
    }, []);

    return (
        <ul className={styles.list}>
            {repositorio.map(repositorio => (
                <li className={styles.listItem} key={repositorio.id}>
                    <div className={styles.itemName}><b>Nome:</b> {repositorio.name}</div>
                    <div className={styles.itemLanguage}><b>Linguagem:</b> {repositorio.language}</div>
                    <div className={styles.itemDescription}><b>Descrição:</b> {repositorio.description}</div>
                    <a className={styles.itemLink} target="_blank" href={repositorio.html_url}>Visitar no GitHub</a>
                </li>
            ))}
        </ul>
    );
};

export default Repositorio;