# Changelog

What changed in each version of the Arroway plugin. Every version is also a [release](https://github.com/oaleviola/arroway-plugin/releases) of this repository.

[English](#english) · [Español](#español) · [Português](#português)

## English

### 0.1.64

- **Arroway's gates can now run in Grok Build's agents window.** That window does not run a plugin's hooks, so the plugin brings a script that adds the gates to your own hooks, in `~/.cursor/hooks.json`. Your agent offers to turn them on once, and nothing is written without your yes. Every other hook you have there is kept, and `--remove` undoes it. Once they are on, updating the plugin is enough.
- **In Grok Build's terminal agent, a gate fires once even when both places have it.** With the plugin's hooks and yours both in place, the same event reached the gate twice. The second one now stays quiet.
- The connection header added in 0.1.63 is gone. It said the plugin was installed, not that its gates were running.

### 0.1.63

- **Grok Build is recognized as having the plugin.** The package now states its version in the connection, so Arroway stops asking people who already installed it in Grok Build to install it. Update the plugin and reconnect. Grok Build's agents window does not run plugin hooks, and the README now says so.

### 0.1.62

- **The cockpit is gone from the plugin.** The plugin no longer reports your sessions, no longer holds a stop to wait for a message, no longer rings a bell to wake a session, and no longer relays permission decisions: the hooks and the Codex helper (`bin/arroway-codex-bell.mjs`) that did that are removed. Reading before the first change, checking before publishing and recording before you end a turn work exactly as before. Updating is optional: an older version keeps working, and the parts that talked to the cockpit simply get no answer.

### 0.1.61

- **Cursor is now called Grok Build in everything the plugin says.** The tool changed its name on November 30. Nothing to reinstall: the folders and files it reads keep their names, and so does this package's manifest for it. Notes of earlier versions stay as they were written.

### 0.1.60

- **When you record your work, the stop now asks about the open handoffs it may have settled.** It is the same stop that already asked for the record, with one more question, asked once per handoff: closed with a note, or still open. The answer to a record also shows what each of those handoffs is about, not only its code. The server asks, so earlier versions ask too; this version updates the README.

### 0.1.59

- **When Arroway's gate does not answer, the plugin now says so, once per session.** Before, a server that was down or refusing let the tool run with no word that the check "read before you write" had not happened. Now the first tool that runs without that check shows one line saying so, and that the check stays off for the rest of the session if the failure keeps up. Nothing is blocked: refusing every tool whenever the server hiccups would lock the session, so the plugin warns instead.

### 0.1.58

- **In Cursor, the first-write refusal now carries a reference the session already knows.** Cursor gives the refusal to the agent as a tool error, with its own line telling the agent not to work around it, and a Claude model read that as an injection and wrote anyway. The session opening now describes that framing in advance and announces a reference for the session, and the refusal opens with the same reference. The server's text is unchanged, and nothing changes outside Cursor.

### 0.1.57

- **Codex can be woken from the cockpit by a helper on the Mac.** The plugin does not open a Codex turn by itself. `bin/arroway-codex-bell.mjs`, running on the person's machine, asks the cockpit bell and runs `codex queue` when a message is waiting. The same thread is not woken twice within 90 seconds. Cursor still waits for its next stop.

### 0.1.56

- **Cursor sessions now show up in the cockpit.** Cursor hands the result of a tool to the plugin in a different field than Claude Code, so the plugin never picked up the session credential that comes with the first read. Without it, a Cursor session was never reported to the cockpit and could not receive messages there. The plugin now reads the result in either form.

### 0.1.55

- **In Cursor, the plugin's refusal no longer looks like a tool error.** When the hook stops the first file change of a session, Cursor now shows the reason to you and to the agent in its own message channels, and the session opening says in advance that this can happen once. The README explains it.

### 0.1.54

- **Moving a card is no longer treated as publishing.** For a connector's tools, the plugin now tells the server which fields a request carries (never their values), so a change of status, label or assignee goes through without a text check, and a comment on one card is not confused with a comment on another. The README says exactly what is sent.

### 0.1.53

- **The publishing check keeps up with parallel calls.** When several acts of publishing arrive at the same time, the check no longer loses track of the ones it already asked about, so a repeated act goes through instead of being stopped again. The windows are in the README.

### 0.1.52

- **The cockpit names the right client in more cases.** Codex is now recognized at the start and end of a session too, not only when a turn ends, and Claude Code is recognized even when it does not set its client name. Before, those sessions could show up under the wrong client or none.

### 0.1.51

- **An approval from the cockpit is valid for that one request only.** The permission hook now fingerprints the exact request on your machine and accepts an "allow" only when it comes back bound to that fingerprint and to a single-use code, signed with the session's credential. Anything else approves nothing, and the window asks as usual. The README now says what the permission hook does and does not do.

### 0.1.50

- **Cowork sessions in the cockpit.** The plugin now tells Cowork apart from Claude Code, so your Cowork sessions show up in the cockpit with their own badge, including the ones that already ended, with a link to continue in Cowork.

### 0.1.49

- **Easier to find in plugin directories.** The README now has Usage and Examples sections, and the marketplace entry declares its category (productivity). Nothing changes in how the plugin works.

### 0.1.48

- **Approving from the cockpit (Claude Code and Codex).** When the agent asks permission to run a tool and your cockpit was open in the last few minutes, you can allow or deny it in the cockpit instead of the window. If you do not answer within 20 seconds, the window asks as usual. Cursor is left out.

### 0.1.47

- **The cockpit.** Your agent sessions in one place, with a message to the session that is waiting for you. It stays off until you turn it on in the Arroway panel; while it is off, the plugin sends nothing new.

### 0.1.46

- **Checking text before publishing.** Before an act that publishes text for other people — a pull request, a comment, a release, a message — the plugin asks once for a check against what your team decided. Repeating the same act without checking goes through with a note. It can be turned off in the plugin's configuration.

## Español

### 0.1.64

- **Las compuertas de Arroway ya pueden funcionar en la ventana de agentes de Grok Build.** Esa ventana no ejecuta los hooks de un plugin, así que el plugin trae un script que añade las compuertas a tus propios hooks, en `~/.cursor/hooks.json`. Tu agente se ofrece a activarlas una vez, y nada se escribe sin tu sí. Los demás hooks que tengas ahí se conservan, y `--remove` lo deshace. Una vez activas, basta con actualizar el plugin.
- **En el agente de terminal de Grok Build, una compuerta se dispara una sola vez aunque esté en los dos sitios.** Con los hooks del plugin y los tuyos a la vez, el mismo evento llegaba dos veces a la compuerta. Ahora el segundo se queda callado.
- El encabezado de conexión añadido en la 0.1.63 desaparece. Decía que el plugin estaba instalado, no que sus compuertas estuvieran funcionando.

### 0.1.63

- **Arroway reconoce el plugin en Grok Build.** El paquete declara ahora su versión en la conexión, así que Arroway deja de pedirle que lo instale a quien ya lo tiene en Grok Build. Actualiza el plugin y vuelve a conectar. La ventana de agentes de Grok Build no ejecuta hooks de plugins, y el README ahora lo dice.

### 0.1.62

- **El cockpit ya no está en el plugin.** El plugin ya no informa tus sesiones, no retiene una parada para esperar un mensaje, no toca el timbre para despertar una sesión y no transmite decisiones de permiso: se quitaron los hooks y el ayudante de Codex (`bin/arroway-codex-bell.mjs`) que hacían eso. Leer antes del primer cambio, comprobar antes de publicar y registrar antes de cerrar un turno funcionan igual que antes. Actualizar es opcional: una versión anterior sigue funcionando, y las partes que hablaban con el cockpit simplemente no reciben respuesta.

### 0.1.61

- **Cursor ahora se llama Grok Build en todo lo que dice el plugin.** La herramienta cambió de nombre el 30 de noviembre. No hay nada que reinstalar: las carpetas y los archivos que lee conservan su nombre, y también el manifiesto de este paquete para ella. Las notas de versiones anteriores quedan como se escribieron.

### 0.1.60

- **Cuando registras tu trabajo, la parada ahora pregunta por los relevos abiertos que pudo haber resuelto.** Es la misma parada que ya pedía el registro, con una pregunta más, una vez por relevo: cerrado con una nota, o sigue abierto. La respuesta al registro también muestra de qué trata cada relevo, no solo su código. Quien pregunta es el servidor, así que las versiones anteriores también preguntan; esta versión actualiza el README.

### 0.1.59

- **Cuando la puerta de Arroway no responde, el plugin ahora lo dice, una vez por sesión.** Antes, un servidor caído o que rechazaba dejaba correr la herramienta sin avisar que la verificación "leer antes de escribir" no había ocurrido. Ahora la primera herramienta que corre sin esa verificación muestra una línea que lo dice, y que la verificación sigue apagada el resto de la sesión si la falla continúa. No se bloquea nada: rechazar toda herramienta cada vez que el servidor falle trabaría la sesión, así que el plugin avisa.

### 0.1.58

- **En Cursor, el rechazo de la primera escritura ahora lleva una referencia que la sesión ya conoce.** Cursor le entrega el rechazo al agente como un error de herramienta, con una línea propia que le pide no buscar atajos, y un modelo Claude lo leyó como una inyección y escribió igual. La apertura de la sesión ahora describe ese formato de antemano y anuncia una referencia de la sesión, y el rechazo abre con la misma referencia. El texto del servidor no cambia, y fuera de Cursor nada cambia.

### 0.1.57

- **Codex puede despertarse desde el cockpit con un ayudante en el Mac.** El plugin no abre un turno de Codex por su cuenta. `bin/arroway-codex-bell.mjs`, en la máquina de la persona, hace la pregunta de la campana y ejecuta `codex queue` cuando hay un mensaje esperando. El mismo hilo no se despierta dos veces en 90 segundos. Cursor sigue esperando su próxima parada.

### 0.1.56

- **Las sesiones de Cursor ahora aparecen en el cockpit.** Cursor le entrega al plugin el resultado de una herramienta en un campo distinto al de Claude Code, así que el plugin nunca tomaba la credencial de sesión que llega con la primera lectura. Sin ella, una sesión de Cursor nunca se informaba al cockpit ni podía recibir mensajes desde allí. El plugin ahora lee el resultado en cualquiera de las dos formas.

### 0.1.55

- **En Cursor, el rechazo del plugin ya no parece un error de la herramienta.** Cuando el gancho detiene el primer cambio de archivo de una sesión, Cursor ahora te muestra el motivo a ti y al agente en sus propios canales de mensaje, y la apertura de la sesión avisa de antemano que puede pasar una vez. El README lo explica.

### 0.1.54

- **Mover una tarjeta ya no cuenta como publicar.** En las herramientas de un conector, el plugin ahora le dice al servidor qué campos lleva la petición (nunca sus valores), así que un cambio de estado, etiqueta o responsable pasa sin verificación de texto, y el comentario de una tarjeta no se confunde con el de otra. El README dice exactamente qué se envía.

### 0.1.53

- **La verificación de publicación aguanta llamadas en paralelo.** Cuando varios actos de publicar llegan al mismo tiempo, la verificación ya no pierde los que ya preguntó, así que un acto repetido pasa en lugar de detenerse otra vez. Las ventanas están en el README.

### 0.1.52

- **El cockpit identifica el cliente correcto en más casos.** Codex ahora se reconoce también al inicio y al final de la sesión, no solo cuando termina un turno, y Claude Code se reconoce aunque no indique el nombre del cliente. Antes, esas sesiones podían aparecer con el cliente equivocado o sin ninguno.

### 0.1.51

- **Una aprobación desde el cockpit vale solo para ese pedido.** El hook de permiso ahora calcula en tu máquina la huella del pedido exacto y acepta un "allow" solo si vuelve atado a esa huella y a un código de un solo uso, firmado con la credencial de la sesión. Cualquier otra cosa no aprueba nada, y la ventana pregunta como siempre. El README ahora dice qué hace y qué no hace el hook de permiso.

### 0.1.50

- **Sesiones de Cowork en el cockpit.** El plugin ahora distingue Cowork de Claude Code, así que tus sesiones de Cowork aparecen en el cockpit con su propia insignia, también las que ya terminaron, con un enlace para continuar en Cowork.

### 0.1.49

- **Más fácil de encontrar en los directorios de plugins.** El README ahora tiene las secciones Uso y Ejemplos, y la entrada del marketplace declara su categoría (productividad). Nada cambia en cómo funciona el plugin.

### 0.1.48

- **Aprobar desde el cockpit (Claude Code y Codex).** Cuando el agente pide permiso para usar una herramienta y tu cockpit estuvo abierto en los últimos minutos, puedes permitirlo o denegarlo en el cockpit en lugar de en la ventana. Si no respondes en 20 segundos, la ventana pregunta como siempre. Cursor queda fuera.

### 0.1.47

- **El cockpit.** Tus sesiones de agente en un solo lugar, con un mensaje a la sesión que te está esperando. Queda desactivado hasta que lo activas en el panel de Arroway; mientras está desactivado, el plugin no envía nada nuevo.

### 0.1.46

- **Revisar el texto antes de publicar.** Antes de un acto que publica texto para otras personas — un pull request, un comentario, una release, un mensaje —, el plugin pide una vez una revisión contra lo que decidió tu equipo. Repetir el mismo acto sin revisar pasa con un aviso. Se puede desactivar en la configuración del plugin.

## Português

### 0.1.64

- **As travas da Arroway agora podem rodar na janela de agentes do Grok Build.** Essa janela não roda os hooks de um plugin, então o plugin traz um script que acrescenta as travas aos seus próprios hooks, em `~/.cursor/hooks.json`. Seu agente se oferece para ligá-las uma vez, e nada é escrito sem o seu sim. Os outros hooks que você tenha ali ficam, e `--remove` desfaz tudo. Com elas ligadas, basta atualizar o plugin.
- **No agente de terminal do Grok Build, cada trava dispara uma vez só mesmo estando nos dois lugares.** Com os hooks do plugin e os seus ao mesmo tempo, o mesmo evento chegava duas vezes ao portão. Agora o segundo fica calado.
- O cabeçalho de conexão criado na 0.1.63 saiu. Ele dizia que o plugin estava instalado, não que as travas dele estavam rodando.

### 0.1.63

- **A Arroway reconhece o plugin no Grok Build.** O pacote agora declara a própria versão na conexão, então a Arroway para de pedir a instalação a quem já o tem no Grok Build. Atualize o plugin e reconecte. A janela de agentes do Grok Build não roda hooks de plugin, e o README agora diz isso.

### 0.1.62

- **O cockpit saiu do plugin.** O plugin não relata mais as suas sessões, não segura mais a parada para esperar uma mensagem, não toca mais a campainha para acordar uma sessão e não repassa mais decisões de permissão: saíram os ganchos e o ajudante do Codex (`bin/arroway-codex-bell.mjs`) que faziam isso. Ler antes da primeira mudança, conferir antes de publicar e registrar antes de encerrar um turno funcionam como antes. Atualizar é opcional: a versão anterior continua funcionando, e as partes que falavam com o cockpit simplesmente ficam sem resposta.

### 0.1.61

- **O Cursor agora se chama Grok Build em tudo o que o plugin diz.** A ferramenta mudou de nome em 30 de novembro. Não há nada para reinstalar: as pastas e os arquivos que ela lê continuam com o mesmo nome, e o manifesto deste pacote para ela também. As notas de versões antigas ficam como foram escritas.

### 0.1.60

- **Quando você registra o trabalho, a parada agora pergunta pelos bastões abertos que ele pode ter resolvido.** É a mesma parada que já pedia o registro, com uma pergunta a mais, uma vez por bastão: fechado com uma nota, ou segue aberto. A resposta ao registro também mostra do que trata cada bastão, e não só o código. Quem pergunta é o servidor, então versões anteriores também perguntam; esta versão atualiza o README.

### 0.1.59

- **Quando o portão da Arroway não responde, o plugin agora avisa, uma vez por sessão.** Antes, servidor fora do ar ou recusando deixava a ferramenta rodar sem dizer que a conferência "ler antes de escrever" não aconteceu. Agora a primeira ferramenta que roda sem essa conferência mostra uma linha dizendo isso, e que a conferência fica desligada no resto da sessão se a falha continuar. Nada é bloqueado: recusar toda ferramenta a cada oscilação do servidor trancaria a sessão, então o plugin avisa.

### 0.1.58

- **No Cursor, a recusa da primeira escrita agora leva uma referência que a sessão já conhece.** O Cursor entrega a recusa ao agente como erro de ferramenta, com uma linha própria pedindo que ele não a contorne, e um modelo Claude leu isso como injeção e escreveu mesmo assim. A abertura da sessão agora descreve esse formato de antemão e anuncia uma referência da sessão, e a recusa abre com a mesma referência. O texto do servidor não muda, e fora do Cursor nada muda.

### 0.1.57

- **O Codex pode ser acordado a partir do cockpit por um ajudante no Mac.** O plugin não abre um turno do Codex sozinho. `bin/arroway-codex-bell.mjs`, na máquina da pessoa, faz a pergunta da campainha e roda `codex queue` quando há uma mensagem esperando. A mesma thread não é acordada duas vezes em 90 segundos. O Cursor continua esperando a próxima parada.

### 0.1.56

- **As sessões do Cursor passam a aparecer no cockpit.** O Cursor entrega ao plugin o resultado de uma ferramenta num campo diferente do Claude Code, então o plugin nunca pegava a credencial de sessão que vem com a primeira leitura. Sem ela, uma sessão do Cursor nunca era relatada ao cockpit nem podia receber mensagens por lá. O plugin agora lê o resultado nas duas formas.

### 0.1.55

- **No Cursor, a recusa do plugin deixa de parecer erro da ferramenta.** Quando o gancho barra a primeira mudança de arquivo da sessão, o Cursor passa a mostrar o motivo para você e para o agente nos canais de mensagem dele, e a abertura da sessão avisa de antemão que isso pode acontecer uma vez. O README explica.

### 0.1.54

- **Mover um card deixa de contar como publicar.** Nas ferramentas de um conector, o plugin passa a dizer ao servidor quais campos o pedido leva (nunca os valores), então mudar status, etiqueta ou responsável passa sem conferência de texto, e o comentário de um card não se confunde com o de outro. O README diz exatamente o que é enviado.

### 0.1.53

- **A conferência de publicação aguenta chamadas em paralelo.** Quando vários atos de publicar chegam ao mesmo tempo, a conferência deixa de perder os que já cobrou, e um ato repetido passa em vez de ser barrado de novo. As janelas estão no README.

### 0.1.52

- **O cockpit reconhece o cliente certo em mais casos.** O Codex agora é reconhecido também no início e no fim da sessão, não só quando um turno termina, e o Claude Code é reconhecido mesmo quando não informa o nome do cliente. Antes, essas sessões podiam aparecer com o cliente errado ou sem nenhum.

### 0.1.51

- **Uma aprovação pelo cockpit vale só para aquele pedido.** O gancho de permissão agora calcula na sua máquina a impressão do pedido exato e só aceita um "allow" que volte preso a essa impressão e a um código de uso único, assinado com a credencial da sessão. Qualquer outra coisa não aprova nada, e a janela pergunta como sempre. O README agora diz o que o gancho de permissão faz e o que não faz.

### 0.1.50

- **Sessões do Cowork no cockpit.** O plugin agora distingue o Cowork do Claude Code, e as suas sessões do Cowork aparecem no cockpit com selo próprio, inclusive as que já terminaram, com um link para continuar no Cowork.

### 0.1.49

- **Mais fácil de achar nos diretórios de plugins.** O README agora tem as seções Uso e Exemplos, e a entrada do marketplace declara a categoria (produtividade). Nada muda no funcionamento do plugin.

### 0.1.48

- **Aprovar pelo cockpit (Claude Code e Codex).** Quando o agente pede permissão para usar uma ferramenta e o seu cockpit esteve aberto nos últimos minutos, você pode permitir ou negar no cockpit em vez da janela. Se você não responde em 20 segundos, a janela pergunta como sempre. O Cursor fica de fora.

### 0.1.47

- **O cockpit.** As suas sessões de agente num lugar só, com uma mensagem para a sessão que está esperando você. Fica desligado até você ligar no painel da Arroway; enquanto está desligado, o plugin não manda nada novo.

### 0.1.46

- **Conferir o texto antes de publicar.** Antes de um ato que publica texto para outras pessoas — um pull request, um comentário, uma release, uma mensagem —, o plugin pede uma vez a conferência contra o que o seu time decidiu. Repetir o mesmo ato sem conferir passa com um aviso. Dá para desligar na configuração do plugin.
