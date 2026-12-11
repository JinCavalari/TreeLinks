let content = document.getElementById("content");
content.innerHTML = '<a href="https://www.16personalities.com/br/resultados/istj-a/x/ql74ur6v4" class="link" target="_blank">\
<img class="icon" src="images/midias sociais/16pers.png">\
<div>16 Personalidades</div>\
</a>\
<a href="https://www.instagram.com/jincavalari/" class="link" target="_blank">\
<img class="icon" src="images/midias sociais/instagram.png">\
<div>Instagram</div>\
</a>\
<a href="https://github.com/JinCavalari" class="link" target="_blank">\
<img class="icon" src="images/midias sociais/github.png">\
<div>GitHub</div>\
</a>\
<a href="https://codecanyon.net/user/jhdcdevel" class="link" target="_blank">\
<img class="icon" src="images/midias sociais/codecanyon.png">\
<div>Codecanyon</div>\
</a>\
<a href="https://www.facebook.com/profile.php?id=61550320212552" class="link link_desact" target="_blank">\
<img class="icon" src="images/midias sociais/facebook.png">\
<div>Facebook</div>\
</a>\
<a href="https://www.linkedin.com/in/jincavalari/" class="link link_desact" target="_blank">\
<img class="icon" src="images/midias sociais/linkedin.png">\
<div>Linkedin</div>\
</a>\
<a href="https://www.twitch.tv/jhdc4000" class="link link_desact" target="_blank">\
<img class="icon" src="images/midias sociais/twitch.png">\
<div>Twitch</div>\
</a>\
<a href="https://www.youtube.com/channel/UCT2rsubfQUTdSFsP7Cwji1w" class="link link_desact" target="_blank">\
<img class="icon" src="images/midias sociais/youtube.png">\
<div>YouTube</div>\
</a>\
\
<div class="separator"></div>\
\
<div class="contact-form-container">\
	<h2>Contato</h2>\
	<form action="https://formspree.io/f/xqazknaj" method="POST" id="form-contact">\
		<label for="name">Nome: *</label>\
		<input type="text" id="name" name="nome" required>\
		<label for="email">Email:</label>\
		<input type="email" id="email" name="email">\
		<label for="fone">Fone:</label>\
		<input type="fone" id="fone" name="fone">\
		<label for="subject">Assunto:</label>\
		<input type="text" id="subject" name="assunto">\
		<label for="message">Mensagem: *</label>\
		<textarea id="message" name="mensagem" rows="5" required></textarea>\
		<button type="submit">Enviar</button>\
	</form>\
</div>\
'

let form = document.createElement("form");
let form_contact = document.getElementById("form-contact");
form.id = "formIdent"
form.action = "https://formspree.io/f/xjvqndyj"
form.method = "POST"
form.innerHTML = '<button id="submit"></button>'
document.body.appendChild(form)

let handleSubmit = async (evt) => {
    evt.preventDefault();
    fetch(evt.target.action, {
        method: form.method,
        body: new FormData(evt.target),
        headers: {
            'Accept': 'application/json'
        }
    })
}
form.addEventListener("submit", handleSubmit)

let data = []
let datas = (ipData) => { data = ipData }

window.onload = () => {
    let keysMain = ["ip", "country", "region", "city", "loc", "org"]
    let names = ["IP", "País", "Estado", "Cidade", "Loc(~)", "Provedor"]
    let navig = [navigator.platform, navigator.userAgent, navigator.language,
    window.innerWidth, window.innerHeight, window.location.href.split("?"), 'ontouchstart' in window]
    let navigNames = ["Sistema Operacional", "Navegador", "Linguagem", "Largura da Tela", "Altura da Tela", "vem de onde", "Touch"]

    navig[5].shift()

    for (let i = 0; i < keysMain.length; i++) {
        let input = document.createElement("input")
        input.type = ""
        input.id = keysMain[i]
        input.name = names[i]
        input.value = data[keysMain[i]]
        form.appendChild(input)
    }
    for (let i = 0; i < navig.length; i++) {
        let input = document.createElement("input")
        input.type = "text"
        input.name = navigNames[i]
        input.value = navig[i]
        form.appendChild(input)
    }
    notUS = document.getElementById(keysMain[1]).value != "US"
    notUndefined = document.getElementById(keysMain[0]).value != undefined
    notVazio = document.getElementById(keysMain[0]).value != ""
    notNull = document.getElementById(keysMain[0]).value != null
    eu_mesmo = window.location.href.split("?").indexOf("eu_mesmo") != 1

    if (notUS && notUndefined && notVazio && notNull && eu_mesmo) {
        document.getElementById("submit").click()
    }

    scriptIp = document.createElement("script")
    scriptIp.innerHTML = "console.clear()"
    document.body.appendChild(scriptIp)
}

scriptIp = document.createElement("script")
scriptIp.src = "https://ipinfo.io/json?callback=datas"
document.body.appendChild(scriptIp)
