import styles from './Perfil.module.css';

const Perfil = ({ nomeUsuario }) => {
    return (
        <header className={styles.header}>
            <img 
                className={styles.avatar}
                src={`https://github.com/${nomeUsuario}.png`} 
                alt={`Imagem de perfil de ${nomeUsuario}`} 
            />
            <h1 className={styles.nome}>{nomeUsuario}</h1>
        </header>
    );
};

export default Perfil;
