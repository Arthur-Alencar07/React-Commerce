import "./style.scss";

export default function LoginPage() {

    return (
        <div className="loginpage">
            <section className="modal-login">
                <img src="./assets/images/Default-Icon.png" alt="Otica Foto Grajaú - Logo" />

                <div>
                    <h2>Nome de Usuário</h2>
                    <input type="text" />
                </div>

                <div>
                    <h2>Senha de Acesso</h2>
                    <input type="password" />
                </div>

                <button>Acessar</button>
            </section>
        </div>
    )
}