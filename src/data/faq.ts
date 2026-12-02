/**
 * Contenido del FAQ "Por qué sí / por qué no invertir en FINMAYOR".
 *
 * Fuente: `Por que si y por que no debieses invertir en FINMAYOR.pptx`
 * (láminas 2–5 para "por qué no", 8–10 para "por qué sí"). El texto se copió
 * casi literal; solo se corrigieron erratas evidentes. Cada respuesta es una
 * lista de párrafos.
 *
 * Pendientes de la fuente: varias respuestas citan un gráfico ("ver gráfico")
 * que aún no está en la web, y la de "variabilidad de riesgo" tiene una cifra
 * incompleta ("5, ? veces") que hay que confirmar antes de publicar.
 */

export interface FaqItem {
  question: string;
  answer: string[];
}

export interface FaqSection {
  id: string;
  title: string;
  items: FaqItem[];
}

export const porQueSi: FaqSection = {
  id: 'por-que-si',
  title: 'Por qué sí debieses invertir en FINMAYOR',
  items: [
    {
      question: 'Aumento inmediato del ingreso mensual',
      answer: [
        'RHG supera ampliamente a los Depósitos a Plazo renovables continuamente y a las Rentas Vitalicias, que por garantizar el ingreso toman para ellas todo el capital al término.',
        'RHE supera ampliamente (9% en los últimos 15 años y 8% en los últimos 20, incluida la Crisis Subprime) a un arriendo residencial, y sin los problemas propios de las viviendas que envejecen.',
        'RAPV convierte un objeto de mera contemplación en un flujo mensual constante y provechoso.',
      ],
    },
    {
      question: 'Inmensa tranquilidad de no estar agotando el capital',
      answer: [
        'Al consumirse solo el mayor valor de la inversión, el inversionista gasta con total indulgencia, teniendo como límite el flujo mensual, evidentemente fácil de contrastar con un nivel de gasto; a mucha diferencia de comparar un stock de capital con flujos mensuales, a través de cálculos financieros condicionados a supuestos circunstanciales y a excesos de precaución, que pueden llevar a la paradoja de “envejecer pobre y morir rico”.',
      ],
    },
    {
      question: 'Tranquilidad de recibir el abono de la mensualidad constante y a tiempo',
      answer: [
        'Tranquilidad de saber que, sin hacer cálculos, revisar vencimientos, solicitar rescates, etc., el día 27 del mes recibirá un abono fijo en UF, sin experimentar la ansiedad de cuánto habrá subido o bajado un inadecuado fondo de capitalización, el posible atraso de su arrendatario o la amargura de comerse el capital de un depósito a plazo que muchas veces ni siquiera supera a la inflación.',
      ],
    },
    {
      question: 'Satisfacción de heredar el 100% del patrimonio',
      answer: [
        'Satisfacción porque el total del patrimonio acopiado pasará a la siguiente generación y con completa independencia del usufructo por parte de quienes lo construyeron. Al producirse el traspaso generacional, más o menos coincidente con el término de la vida activa y acumulación de los herederos, este capital pasa a ser un seguro intergeneracional para cubrir a aquellos descendientes que, por distintas circunstancias, no pudieron asegurar una vejez en el estándar en que crecieron.',
      ],
    },
    {
      question: 'Tranquilidad de poder salir sin costo y en cualquier instante',
      answer: [
        'Cuenta con la tranquilidad de estar a solo una instrucción de distancia para poner término al servicio, sin tener que forzar plazos o asumir costos de salida, así como tampoco estar obligado a rescatar los capitales, ya que estos siguen a tu nombre en las cuentas de los custodios.',
      ],
    },
    {
      question: 'Asombroso beneficio tributario',
      answer: [
        'En el caso de la Renta Heredable Estabilizada, al invertirse el capital para permanecer hasta su herencia, es decir, sin liquidarse más que el mayor valor que se va generando, se produce un efecto que en algún grado equivale a reversar el impuesto que se pagó al percibirse ese dinero invertido.',
        'En términos prácticos, a modo de ejemplo, si el primer año de la inversión se percibe un 10% de mayor valor, habrá que pagar impuesto solo sobre una fracción del 10% que se ganó (fracción de 10/110, o diez cientodiezavos), es decir, se gravará solo un 0,9% en lugar del 10% ganado. Una mejor explicación de este beneficio se desarrolla durante una reunión.',
      ],
    },
    {
      question: 'Insensibilidad a las caídas abruptas y profundas del mercado',
      answer: [
        'Contrario a las angustias que les producen a los inversionistas la profundidad de las caídas abruptas del mercado, en el caso de los planes de FINMAYOR estas resultan irrelevantes para su propósito, cual es entregar las rentas. Así puede verse que las caídas abruptas del inicio de la Pandemia (marzo 2020) o del Día de la Liberación (abril 2025) no alteraron en nada las variables de estado de estas inversiones.',
      ],
    },
    {
      question: 'Captura automática del ascenso de las burbujas',
      answer: [
        'Producto del diseño de la RHE y la RAPV, el ascenso de toda burbuja será capitalizado a través de sucesivas y automáticas capturas del mayor valor. En este sentido, la modalidad de operación del modelo bien podría nombrarse como “comeburbuja”.',
        'Así, en los 161 días de la burbuja del año 2000 (oct 1999 – mar 2000) ambos productos habrían capturado el 70% de la subida de los precios, acumulando un excedente de capital estabilizador que supliría 11 años de rentas mensuales hasta que el mercado volviera a generar mayor valor (ver gráfico).',
      ],
    },
    {
      question: 'Inmenso beneficio por distinguir variabilidad de riesgo',
      answer: [
        'Entendiendo que a mediano plazo el Fondo E fue CERTERAMENTE MÁS RIESGOSO que el Fondo A, en cuanto a la probabilidad de generar una pensión insuficiente (el verdadero riesgo), y que ello nada tiene que ver con las ilusiones y desilusiones (ilusiones al fin) de haber ganado o perdido mucho en el intertanto, que es variabilidad.',
        'Es decir, en el largo plazo, como aquel que transcurrirá hasta una herencia, la variabilidad de instrumentos de muy alta rentabilidad resulta irrelevante frente a la rentabilidad capturada. En términos más técnicos, la probabilidad de generar una cierta rentabilidad o más al término será certeramente mayor en el instrumento comúnmente mal llamado más riesgoso que en el contrario. Así, por ejemplo, si un inversionista se hubiera cambiado del Fondo A al Plan Capitalización de APV, a la fecha tendría 5,? veces más capital a heredar.',
        'Este efecto beneficioso de una mayor variabilidad media raíz para iguales rentabilidades medias raíces puede mostrarse con un simple juego de dominós, expresión concordante con la media de las distribuciones lognormales, propias de rentabilidades a través del tiempo.',
      ],
    },
    {
      question: 'Forzamiento del usufructo de rendimientos venturosos',
      answer: [
        'En las RHE y RAPV, acorde a la filosofía de los planes de usufructuar de toda la renta del capital, independientemente de las mensualidades fijas, cuando se da la condición en que el capital invertido supera en al menos seis mensualidades a la inversión inicial en UF, ese exceso se entrega irrenunciablemente al inversionista, para que lo disfrute, lo done, lo malgaste o, por último, lo capitalice en otra institución financiera tradicional.',
        'En promedio, las rentas esporádicas representaron del orden de 6 o 4 mensualidades adicionales al año en los últimos 15 o 20 años, respectivamente. Evidentemente estas rentas esporádicas no son previsibles y por ende no deben ser consideradas en planificaciones de corto plazo.',
      ],
    },
    {
      question: 'Completa liquidez',
      answer: [
        'Aun cuando los planes están pensados para perdurar de por vida, para casos extremos que vienen a cambiar todo plan es un beneficio que la inversión tenga liquidez diaria y que su producto se deposite en la cuenta corriente del inversionista dentro de una semana, lo que obviamente supera a propiedades de renta, inversiones con plazos de salida, Depósitos a Plazo, etc.',
      ],
    },
    {
      question: 'Tranquilidad de no estar expuestos a corralitos, estallidos sociales, etc.',
      answer: [
        'La localización de las inversiones y su registro a nombre del titular precave mayoritariamente al inversionista de las preocupaciones que emergen de las recurrentes ideas revolucionarias que han afectado a los países de la región.',
      ],
    },
  ],
};

export const porQueNo: FaqSection = {
  id: 'por-que-no',
  title: 'Por qué (crees) no debieses invertir en FINMAYOR',
  items: [
    {
      question: '¿Y si sufro un fraude?',
      answer: [
        'FINMAYOR no recibe ni custodia los valores del inversionista, por lo que es imposible que se apropie de su dinero. La facultad de dar órdenes opera entre las cuentas que el inversionista tiene vigentes en sus instituciones financieras, y se restringe a solo mover dinero dentro de ellas.',
      ],
    },
    {
      question: '¿Y si se destruye el capital invertido?',
      answer: [
        'La posibilidad de pérdida completa del capital, es decir, una pérdida irrecuperable, no existe desde el momento en que la parte del capital invertida en Renta Variable está distribuida en 100 acciones componentes del índice NASDAQ 100. Es decir, el llamado riesgo de ruina sí se puede dar al quebrar la única acción en que estuviéramos invertidos, pero no se puede dar (en términos prácticos) que quiebren 100.',
        'Asimismo, a quienes imaginen que los mercados bursátiles pueden caer y nunca más recuperarse (y por ende nunca más generar rentas) baste referirlos a la evidente e inexorable evolución y crecimiento de la humanidad desde siempre.',
      ],
    },
    {
      question: '¿Y si se interrumpe el pago de la Renta?',
      answer: [
        'Tal como se muestra en los Back Testing (simulación de la modalidad de inversión sobre períodos pasados), las rentas se pagaron sin interrupción en los 240 meses de los últimos 20 años, a mucha diferencia de, por ejemplo, los ingresos por arriendos, en que las vacancias son evidentemente significativas.',
        'Es importante destacar que el período de 20 años considerado incluyó la crisis Subprime y la pandemia del COVID, ambas de ocurrencia cada 100 años aproximadamente. Para quien imagine que pueda haber crisis de aún mayor duración, ello se puede incorporar explícitamente en el dimensionamiento de la inversión del capital estabilizador, que tiene exactamente por propósito suplir las mensualidades en períodos de no crecimiento del mercado.',
      ],
    },
    {
      question: '¿Y si no puedo rescatar a tiempo lo invertido?',
      answer: [
        'Los instrumentos en que se invierte el capital son de liquidez diaria y con volúmenes transados simplemente enormes. La orden de rescate la puede dar usted directamente, sin participación de FINMAYOR.',
        'En el caso particular de la inversión en bonos de la RHG, el que estos tengan un plazo original para la devolución del capital no quita que todos los días estén cambiando de manos; y si se ha invertido en períodos de tasas máximas, se liquiden con una importante rentabilidad no buscada, adicional a los flujos recibidos.',
      ],
    },
    {
      question: '¿Y para qué quiero más rentabilidad si me basta con la que tengo?',
      answer: [
        'Muchas personas objetan capturar mejores desempeños en base a la idea de que con lo que reciben les basta. Sin embargo, no reparan en que siempre habrá otras personas o instituciones (de beneficencia) a quienes ayudar y que estarían agradecidas de recibir mayores aportes, mientras a usted no le demandaría más capital que el que actualmente tiene destinado a esa prestación.',
        'Particularmente importante es este punto para quienes ejercen formalmente la filantropía a través de erogaciones periódicas que, cual instrumentos de flujo, no deben seguir el inadecuado modelo de inversiones de capitalización (Teoría de Portafolios, que aun con Premio Nobel de por medio, no respeta la definición de que las inversiones en cuestión están ideadas para no ser liquidadas, por lo que mal podrían requerir ser cubiertas de un evento que no ocurrirá).',
      ],
    },
    {
      question: '¿Y no estaremos en una burbuja?',
      answer: [
        'Como hasta el desarrollador de la Teoría de Portafolios prefirió no ocupar para sí mismo su creación, no es raro que muchos prefieran omitir a actuar y asumir la responsabilidad de sus decisiones. Una manera clásica de omitir es presumir estar informados y adelantar (cual antiguo predictor de terremotos) que estamos en una burbuja.',
        'La manera de comparar rigurosamente la situación actual con la burbuja del 2000 (ver gráfico) es escalar ambos niveles de precios de los 161 días previos al estallido con los últimos 161 actuales. Mientras en el primer caso el aumento fue de un 99,2%, en el caso actual la variación resulta insignificante. Sobran más comentarios.',
      ],
    },
    {
      question: '¿Y con cuántos distintos actores hay que ver la inversión fuera de Chile?',
      answer: [
        'Su dinero es entregado a una institución financiera nacional (SURA/BICE), que gestiona sus transacciones frente al corredor y custodio internacional (Pershing), que, dicho sea de paso, es muchísimas veces más grande que las instituciones nacionales. Por lo tanto, las exigencias de información o servicios que usted tenga se hacen centralizadamente en la institución a la que le entregó su dinero. Por ejemplo, una herencia de las inversiones por fallecimiento del titular se requiere exclusivamente a la institución nacional.',
        'Todo lo anterior sin perjuicio de que las acciones o bonos extranjeros de propiedad del inversionista permanecen registrados a su nombre en el emisor extranjero de esos títulos, y no como participaciones o cuotas de inversiones colectivas representadas por una administradora. Por ejemplo, en el caso de inversión en acciones de las gigantes tecnológicas, al inversionista le son enviados periódicamente los poderes para votar en las elecciones de directorio, al igual como ocurre en Chile.',
      ],
    },
    {
      question: '¿Y no será mejor pagar “cero impuestos” que una buena rentabilidad?',
      answer: [
        'Muchas personas confunden el pagar el mínimo de impuesto con el propósito de hacer rentar inversiones, cuando en realidad los impuestos son solo un medio más para obtener la rentabilidad “después de impuesto”. De este modo, lo correcto es comparar las rentabilidades después de impuestos y no encandilarse con cualquier exención.',
        'Por ejemplo, muchas personas se aferran a los arriendos DFL aun cargando con una serie de molestias, con el propósito de conservar una exención a la que le asignan un valor emocional y no económico. Específicamente, si un arriendo exento (con vacancias, cuentas impagas, etc.) genera un 3% real de renta, basta con obtener una renta alternativa mayor a 4,2% para tener certeza de que dicha exención es un mal beneficio. En nuestro caso hemos dado más del doble en los últimos veinte años, por lo que muchas veces las exenciones solo vienen a confundir al inversionista.',
      ],
    },
    {
      question: '¿Y de dónde salen rentabilidades tan maravillosas?',
      answer: [
        'Muchas veces a las personas “les da lata” acercarse a conocer las rentabilidades de largo plazo (20 años) que entregan los distintos instrumentos, por lo que les puede parecer normal renovar por años un Depósito a Plazo que da cero rentabilidad real media, o invertir en un Fondo Mutuo tan diversificado como un “aliño completo”, cuyo desempeño, con aún más lata, menos se puede descomponer en las fuentes que lo originan.',
        'También algunos llegan a creer que es adivinanza percatarse de que bonos comprados en situación de tasas máximas históricas aportarán (sin presión de tiempo) una muy buena y garantizada rentabilidad.',
        'Así, entonces, escuchar de la existencia de una buena rentabilidad media de largo plazo se asocia al espacio de lo increíble, mientras paralelamente invierten su capital en “datos” que nunca nadie ha contrastado con la realidad que termina ocurriendo (forecast accuracy). Por el contrario, no es misterio que los sectores económicos que están renovando el PIB mundial tengan excelentes rentabilidades medias, mientras los que ya dejaron de renovarlo, como el carbón, el petróleo, los sombreros, etc., salvo vivezas de corto plazo, no pueden tener ningún atractivo para invertir a largo plazo.',
      ],
    },
    {
      question: '¿Y si cae para siempre el precio del dólar?',
      answer: [
        'Los muchos ciudadanos americanos retirados que se van a vivir a San Miguel de Allende, en México, ni vislumbran una valoración del peso mexicano frente al dólar americano (caída del precio del dólar) que haga bajar su poder adquisitivo.',
        'En los últimos 20 años en Chile, la relación entre el dólar y la UF (que nos protege de la inflación local) no ha tenido tendencia, sino solo variaciones, las cuales son absorbidas por la misma fracción de inversión en renta fija en Chile que estabiliza las variaciones de la renta variable. Viene al caso complementar que, más atrás de estos últimos 20 años, en el período de lo que fue el “milagro chileno”, efectivamente se produjo una baja del precio del dólar en UF, o apreciación de la UF.',
        'Si usted cree que ese milagro se volverá a repetir, determine cuándo va a ser y en ese entonces apueste por la UF contra el dólar.',
      ],
    },
    {
      question: '¿Y si, aun así, ocurre algo que nunca ha ocurrido?',
      answer: [
        'El que una persona imagine eventos nunca ocurridos desde que hay registros, y que a los demás no nos sea posible asegurar que ellos no ocurrirán, no convierte a esos eventos en probabilísticamente comparables con muchos otros riesgos con que convivimos diariamente.',
        'Así, si bien nadie puede asegurar que no nos puedan caer dos meteoritos simultáneamente sobre nuestras cabezas, o que un día la bolsa se desplome y nunca más se recupere, ello no hace de estos pensamientos objeto de interés o análisis, ya que la evidencia muestra que antes de que ellos ocurran sí se habrán materializado otros riesgos cotidianos, como por ejemplo que se nos gatillen simultáneamente no una, sino dos enfermedades mortales, tal como sí ha ocurrido, mientras los otros nunca han ocurrido.',
        'En el tema de los riesgos que emergen de nuestras decisiones, no podemos pretender eliminarlos, sino solo buscar balancearlos con los que pueden manifestarse en razón del solo hecho de vivir.',
      ],
    },
  ],
};

// Order = button order (left to right); the first one is open by default.
export const faqSections: FaqSection[] = [porQueNo, porQueSi];
