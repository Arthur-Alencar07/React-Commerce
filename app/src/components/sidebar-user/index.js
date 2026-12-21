import "./style.scss";

import {Link} from "react-router-dom";

export function ComponentSideBarUser() {

    return (
        <div className="component-sidebar-user">
            <div id="logo-card">
                <img src="./assets/images/Logo.png" alt="Ótica Foto Grajaú-Icon" />
            </div>

            <div className="label-card">
                <h2>Sistema de Gestão</h2>
                <h3>Uso Interno - Somente Funcionários</h3>
            </div>

            <nav className="nav-buttons">
                <Link to=''>Dashboard</Link>
                <Link to=''>Clientes</Link>
                <Link to=''>Estoque</Link>
                <Link to=''>Documentos</Link>
                <Link to=''>Anotações Administrativas</Link>
                <Link to=''>Relatórios</Link>
                <Link to=''>Usuários e Configurações</Link>
            </nav>

            <div className="leave-card">
                <div id="user-initial"><p>AH</p></div>
                <div>
                    <h2>Arthur Henrique</h2>
                    <h3>Administrador</h3>
                </div>
                <button>Leave</button>
            </div>
        </div>
    )
}