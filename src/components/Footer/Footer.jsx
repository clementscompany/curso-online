import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Logo from '@/components/Logo';
import { ROUTES, APP_FULL_NAME } from '@/utils/constants';
import styles from './Footer.module.scss';

const COLUMNS = [
  {
    title: 'Plataforma',
    links: [
      { label: 'Cursos', to: ROUTES.courses },
      { label: 'Desafios', to: ROUTES.challenges },
      { label: 'Ranking', to: ROUTES.ranking },
      { label: 'Certificados', to: ROUTES.certificates },
    ],
  },
  {
    title: 'Estudante',
    links: [
      { label: 'Entrar', to: ROUTES.login },
      { label: 'Criar conta', to: ROUTES.register },
      { label: 'Painel', to: ROUTES.dashboard },
      { label: 'Perfil', to: ROUTES.profile },
    ],
  },
  {
    title: 'Instituicao',
    links: [
      { label: 'Sobre o IPIB', to: ROUTES.home },
      { label: 'Biblioteca', to: ROUTES.home },
      { label: 'Contactos', to: ROUTES.home },
      { label: 'Ajuda', to: ROUTES.home },
    ],
  },
];

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.inner}>
      <div className={styles.brand}>
        <Logo variant="light" size="md" />
        <p className={styles.description}>
          Plataforma de aprendizagem de programacao do {APP_FULL_NAME}. Desenvolve competencias
          tecnicas com cursos interativos, desafios e acompanhamento de progresso.
        </p>
        <ul className={styles.contact}>
          <li>
            <MapPin size={15} /> Benguela, Angola
          </li>
          <li>
            <Mail size={15} /> geral@ipib.ao
          </li>
          <li>
            <Phone size={15} /> +244 272 000 000
          </li>
        </ul>
      </div>

      <div className={styles.columns}>
        {COLUMNS.map((column) => (
          <div key={column.title} className={styles.column}>
            <h4>{column.title}</h4>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    <div className={styles.bottom}>
      <span>&copy; {new Date().getFullYear()} IPIB Code. Projeto Final de Curso.</span>
      <div className={styles.socials}>
        <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={17} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <Linkedin size={17} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
