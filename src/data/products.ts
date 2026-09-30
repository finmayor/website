/**
 * Product catalogue for <Products>, with the long-form detail pulled out of the
 * client-facing PDFs in `public/archivos/`.
 *
 * `summary` is what the expanding panel renders on hover. It is deliberately
 * *not* a copy of the PDFs: each document was reduced to the sections that
 * answer a buyer's question, in Spanish, with the marketing framing kept only
 * where it carries information.
 *
 * Contract for rendering:
 *
 * - All four products carry the **same** `summary` key set, so a panel can
 *   iterate the fields in a fixed order and skip whatever is `null` rather than
 *   probing for shape. `null` always means "the source document does not cover
 *   this section" — never "unknown" and never "empty string".
 * - `risk` is always an object, also fully uniform, so the panel can decide
 *   whether a sub-section is worth showing without checking three products.
 * - `comparison.columns[0]` is an empty string. It is the blank corner cell of
 *   the source table; `rows[].values` holds the data columns only, so
 *   `values.length === columns.length - 1`.
 * - `costs[].detail` is optional and only set where the source has more to say
 *   than the percentage.
 * - `aiSummary` is generated from the fields named above rather than stored
 *   independently, so treat it as derived data: it is the field to re-read when
 *   a source PDF changes, and the one to review before publishing, since a
 *   generated summary of a financial product carries the same claims as the
 *   source without carrying its qualifiers by default.
 *
 * Provenance and caveats — worth reading before any of this reaches a page:
 *
 * - Figures are transcribed from FINMAYOR's own product documents, and are the
 *   firm's claims, not audited or independently verified results. Anything
 *   presented publicly should carry that framing.
 * - The composition and performance charts in the PDFs are images, so
 *   `composition` and `trackRecord` carry the captions and the surrounding
 *   prose but **not** the underlying series. If the panel needs real numbers,
 *   they have to come from elsewhere.
 * - `Renta Heredable de APV.pdf` says "flujo anual recurrente y estable" in its
 *   manager comment while its purpose section (and every other product) is
 *   monthly; monthly is used here. Both products also share a "renta base 6%"
 *   back test but quote different sporadic ranges, which is unaddressed upstream.
 */

export interface ProductCost {
  concept: string;
  value: string;
  detail?: string;
}

export interface ProductRisk {
  /** Risk of a monthly payment going unpaid, as the document frames it. */
  payment: string | null;
  /** Upside on early liquidation, where the document quantifies one. */
  upside: string | null;
  /** Variability of the underlying exposure, and how it is handled. */
  variability: string | null;
  /** Inheritance-tax and other standing caveats. */
  note: string | null;
}

export interface ProductComparison {
  caption: string;
  /** First entry is the empty corner cell; see the note at the top. */
  columns: string[];
  rows: { label: string; values: string[] }[];
}

export interface ProductSummary {
  /** Filename under `public/archivos/`, kept equal to the product's `href`. */
  source: string;
  /** The product's stated purpose ("objeto"). */
  purpose: string;
  /** What sets it apart from the alternatives the document names. */
  highlight: string | null;
  /** The payout mechanics, e.g. base rent plus a sporadic range. */
  flow: string | null;
  management: string;
  composition: string[];
  tax: string | null;
  accounting: string | null;
  managerComment: string | null;
  risk: ProductRisk;
  trackRecord: string | null;
  timeRise: string | null;
  costs: ProductCost[];
  comparison: ProductComparison | null;
  footnotes: string[];
}

export interface Product {
  title: string;
  slogan: string;
  /** Who the product is for, as stated in the document. */
  target: string;
  /**
   * One paragraph condensing `target`, `summary.purpose`, `summary.highlight`,
   * `summary.flow` and `summary.composition` into a single read. This is a
   * written synthesis, not a runtime join of those fields — it is a
   * convenience for the panel's intro paragraph, so it is allowed to read
   * smoothly across the seams rather than repeating each field in turn.
   *
   * It introduces no figure that is not already in `summary`. A source field
   * that is `null` is simply left out of the paragraph rather than called out,
   * so the five inputs yield different paragraph shapes across products.
   */
  aiSummary: string;
  href: string;
  image: string;
  /**
   * Brand colour for the panel wash, numeral and stripe, taken from the
   * `image` artwork so the two cannot drift apart. Used at 15% over white as a
   * background wash only — as solid text it would fall to ~1.8:1 on white, so
   * anything that carries words darkens it against `--color-payflo-dark` first.
   */
  accent: string;
  /** Optional secondary download, rendered as a second link. */
  simulatorHref?: string;
  simulatorLabel?: string;
  summary: ProductSummary;
}

export const PRODUCTS: Product[] = [
  {
    title: 'Renta Heredable Garantizada',
    slogan: 'Como una renta vitalicia, pero heredable.',
    target: 'Dirigido a personas mayores de 60 años, que hayan completado su etapa de acumulación y que busquen la tranquilidad de disponer de ingresos garantizados, sin estar agotando el patrimonio a través de una Renta Vitalicia o de la descapitalización de Depósitos a Plazo.',
    aiSummary:
      'Pensado para personas mayores de 60 años que ya completaron su etapa de acumulación y buscan ingresos garantizados, sin agotar el patrimonio como lo haría una Renta Vitalicia o la descapitalización de Depósitos a Plazo. Convierte el capital acumulado en un flujo mensual garantizado en dólares que conserva íntegramente el patrimonio para las siguientes generaciones, sin limitar el rescate ante una eventualidad. Frente a los instrumentos de capitalización, inadecuados a esta edad, y a las propiedades de renta, entrega un canon similar al de un arriendo residencial tradicional pero libre de riesgo de no pago y de problemas. Los ingresos mensuales, equivalentes a una cantidad fija de UFs, tienen la garantía de pago del Tesoro de Estados Unidos, y las desviaciones de la paridad UF/dólar se filtran con una inversión local de monto menor en renta fija de alta liquidez.',
    href: '/archivos/Renta Heredable Garantizada.pdf',
    image: '/amarillo.svg',
    accent: '#EFBD26',
    summary: {
      source: 'Renta Heredable Garantizada.pdf',
      purpose:
        'Transformar el capital acumulado por personas maduras en un flujo mensual garantizado en dólares, conservando íntegramente el patrimonio para entregarlo a las siguientes generaciones, pero sin limitar su rescate ante una eventualidad.',
      highlight:
        'Alternativa superior a los instrumentos de capitalización, inadecuados a esta edad, y a las inversiones en propiedades de renta: entrega un canon similar al de un arriendo residencial tradicional, pero libre de riesgo de no pago y de problemas.',
      flow: 'Ingresos mensuales en dólares, equivalentes a una cantidad fija de UFs, con la garantía de pago del Tesoro de Estados Unidos de América.',
      management:
        'Administración de Carteras Individuales (Ley 20.712). El dinero es invertido por el mismo inversionista en cuentas de su directa propiedad. El gestor actúa bajo un mandato que le permite transformar los ingresos semestrales en dólares en EEUU en abonos mensuales en pesos en la cuenta corriente del inversionista en Chile. El mandato es revocable en cualquier momento.',
      composition: [
        'Bonos del Tesoro de Estados Unidos de América: pagos de intereses semestrales a tasa fija por todo el período y devolución completa del capital al término.',
        'Inversión local de monto menor en renta fija de alta liquidez, que filtra estadísticamente las desviaciones temporales y simétricas de la paridad cambiaria.',
      ],
      tax: null,
      accounting:
        'Incluye el minucioso registro de los movimientos contables en las dos monedas y sus correspondientes fluctuaciones de paridad, incluyendo el manejo FIFO de dólares, lo que facilita el cumplimiento de la normativa tributaria pertinente.',
      managerComment:
        'Permite acceder a rentas garantizadas en dólares hasta por treinta años, sin consumir parte alguna del capital. Al ser un producto de estabilidad de la paridad cambiaria media UF/dólar, los ingresos mensuales percibidos por el inversionista se independizan prácticamente de la inflación chilena.',
      risk: {
        payment:
          'El riesgo de no pago de una mensualidad es prácticamente nulo: tendría que quebrar el Tesoro de Estados Unidos.',
        upside:
          'La ventura por liquidación anticipada del instrumento, en condiciones de tasa neutral, generaría un mayor valor de aprox. 40% sobre la inversión (5% → 3%).',
        variability:
          'La variabilidad de la paridad cambiaria es filtrada a través de una inversión menor en renta fija local de alta liquidez, resultando irrelevante sobre las mensualidades. Queda totalmente neutralizada, por ejemplo, ante caídas de 900 a 500 $/USD en períodos de 10 años, o de 900 a 775 $/USD en 30 años.',
        note:
          'A diferencia de otras inversiones en el extranjero, no está afecta a doble tributación de herencia, eventualidad que en una estrategia de muy largo plazo no debe dejar de considerarse.',
      },
      trackRecord: null,
      timeRise: null,
      costs: [
        { concept: 'TAC Fija de Administración', value: '1,0%' },
        { concept: 'TAC de Custodia', value: '0,4%' },
      ],
      comparison: {
        caption: 'Síntesis comparativa',
        columns: [
          '',
          'Renta Heredable Garantizada',
          'Renta Vitalicia',
          'Propiedad de Arriendo',
          'Depósito a Plazo',
        ],
        rows: [
          { label: 'Rentabilidad Real', values: ['3%', '3%', '3%', '0%'] },
          { label: 'Heredabilidad', values: ['100%', '0%', '100%', '100% - 35%'] },
          { label: 'Continuidad del Pago', values: ['Garantizada', 'Garantizada', '220/240', 'Decreciente'] },
          { label: 'Facilidad de Admin.', values: ['Alta', 'Alta', 'Baja', 'Alta'] },
          { label: 'Liquidez de lo Invertido', values: ['100%', '0%', '0%', 'Según plazo'] },
        ],
      },
      footnotes: [
        'Neutralización de la variabilidad considerando condiciones de rendimiento a término de 5% y Tasa de Carátula de 4,7% (situación a mayo 2026).',
      ],
    },
  },
  {
    title: 'Renta Heredable Estabilizada',
    slogan: 'Como un arriendo, pero más rentable y fácil.',
    target: 'Dirigido a personas mayores de 60 años, que hayan completado su etapa de acumulación y que deseen aumentar significativamente el usufructo del trabajo de una vida, conjuntamente con la certera tranquilidad de no estar agotando el patrimonio.',
    aiSummary:
      'Pensado para personas mayores de 60 años que completaron su etapa de acumulación y desean aumentar significativamente el usufructo del trabajo de una vida, con la certera tranquilidad de no estar agotando el patrimonio. Transforma el capital acumulado en un flujo mensual en UFs que conserva íntegramente el patrimonio para las siguientes generaciones, sin limitar el rescate ante una eventualidad. Entrega más del doble de canon que un arriendo residencial tradicional, con menos riesgo y menos problemas que los instrumentos de capitalización. La renta base es de 6% real anual, más una renta esporádica real de entre 0,8% y 3,4% anual, sobre una estructura de acciones diversificada y estandarizada de las industrias que están renovando el PIB mundial, complementada con instrumentos de renta fija nacional de alta liquidez que neutralizan la inestabilidad de la renta variable.',
    href: '/archivos/Renta Heredable Estabilizada.pdf',
    image: '/rojo.svg',
    accent: '#F44611',
    simulatorHref: '/archivos/Beneficio Tributario.xlsx',
    simulatorLabel: 'Descargar simulador Beneficio Tribut.',
    summary: {
      source: 'Renta Heredable Estabilizada.pdf',
      purpose:
        'Transformar el capital acumulado por personas maduras en un flujo mensual en UFs, conservando íntegramente el patrimonio para entregarlo a las siguientes generaciones, pero sin limitar su rescate ante una eventualidad.',
      highlight:
        'Entrega más del doble de canon que un arriendo residencial tradicional, con menos riesgo y menos problemas que los instrumentos de capitalización, inadecuados a esta edad.',
      flow: 'Renta base real de 6% anual, más una renta esporádica real entre 0,8% y 3,4% anual.',
      management:
        'Administración de Carteras Individuales (Ley 20.712). El dinero es invertido por el mismo inversionista en cuentas de su exclusiva y directa propiedad. El gestor actúa bajo un mandato de administración que le permite reasignar el capital entre las cuentas del inversionista, pero nunca girar desde ellas. El mandato es incondicional y revocable en todo momento.',
      composition: [
        'Acciones, de forma diversificada y estandarizada, de las industrias que están renovando el PIB mundial.',
        'Instrumentos de renta fija nacional de alta liquidez.',
        'Ambos componentes en conjunto neutralizan la inestabilidad de la renta variable para entregar un flujo mensual recurrente y estable.',
      ],
      tax: 'Exime de impuestos el usufructo del trabajo de toda una vida por montos equivalentes a casi el total de la inversión: 49% de la inversión en 10 años, 64% en 20 y 69% en 30, sin tope. Provocado por el natural y progresivo reemplazo del costo por el mayor valor eventual.',
      accounting:
        'Incluye el minucioso registro de todos los movimientos en las dos monedas y sus correspondientes fluctuaciones de paridad, incluyendo el manejo FIFO de títulos y dólares, ayudando a dar cumplimiento a la normativa tributaria.',
      managerComment:
        'Instrumento único que permite acceder a rentabilidades excepcionales. No busca los aciertos de corto plazo propios de las inversiones de capitalización, sino que busca capturar el rendimiento estructural de la renta variable a través del “filtrado estadístico” de su variabilidad.',
      risk: {
        payment:
          'El riesgo de no pago de una mensualidad corresponde a los períodos en que la inversión en renta variable no aumenta de precio por más de un tiempo equivalente a la cantidad de meses de renta que se resguardan en la inversión de renta fija. A la luz de más de dos décadas, es muy menor en comparación a las mensualidades de arriendo no cobradas por vacancia.',
        upside: null,
        variability: null,
        note:
          'A diferencia de otras inversiones en el extranjero, no está afecta a doble tributación de herencia, eventualidad que en una estrategia de muy largo plazo no debe dejar de considerarse.',
      },
      trackRecord:
        'Desempeño 2006-2026 (back testing renta base 6%): entrega ininterrumpida del total de las 240 mensualidades correspondientes a las últimas dos décadas, período que incluyó las condiciones más adversas de los últimos 100 años, como la crisis Subprime y la Pandemia.',
      timeRise: null,
      costs: [
        { concept: 'TAC Fija', value: '1,0%' },
        {
          concept: 'TAC Variable',
          value: '20% del exceso de rentabilidad sobre UF + 6,0% real anual',
        },
      ],
      comparison: {
        caption: 'Síntesis comparativa',
        columns: [
          '',
          'Renta Heredable Estabilizada',
          'Renta Vitalicia',
          'Propiedad de Arriendo',
        ],
        rows: [
          { label: 'Rentabilidad Real', values: ['6,8% - 9,4%', '3%', '3%'] },
          { label: 'Heredabilidad', values: ['100%', '0%', '100%'] },
          { label: 'Liquidez de lo Invertido', values: ['100%', '0%', '0%'] },
          { label: 'Continuidad del Pago', values: ['240/240', '240/240', '220/240'] },
          { label: 'Exención Tributaria', values: ['Muy alta', '0%', 'Acotada'] },
          { label: 'Facilidad de Admin.', values: ['Alta', 'Alta', 'Baja'] },
        ],
      },
      footnotes: [],
    },
  },
  {
    title: 'Renta Heredable de APV',
    slogan: 'De becerro de oro a gallina de huevos de oro.',
    target: 'Dirigido a personas mayores de 60 años, que hayan completado su etapa de acumulación, y que deseen aumentar significativamente el usufructo del trabajo de una vida, conjuntamente con la certera tranquilidad de no estar agotando el patrimonio.',
    aiSummary:
      'Pensado para personas mayores de 60 años que completaron su etapa de acumulación y desean aumentar significativamente el usufructo del trabajo de una vida, con la tranquilidad de no estar agotando el patrimonio. Transforma el capital de APV acumulado en un flujo mensual en UFs que conserva íntegramente el capital para las siguientes generaciones, sin limitar el rescate ante una eventualidad y sin incurrir en el muy gravoso impuesto de un retiro total del ahorro hecho solo para usufructuar su rentabilidad. Permite, en cambio, gozar de esa rentabilidad sin retirar el capital. La renta base es de 6% real anual, más una renta esporádica real de entre 0,1% y 2,5% anual, con la misma estructura de acciones diversificada de industrias que están renovando el PIB mundial complementada con renta fija nacional de alta liquidez.',
    href: '/archivos/Renta Heredable de APV.pdf',
    image: '/verde.svg',
    accent: '#92D050',
    summary: {
      source: 'Renta Heredable de APV.pdf',
      purpose:
        'Transformar el capital de APV acumulado por personas maduras en un flujo mensual en UFs, conservando íntegramente el capital para entregarlo a las siguientes generaciones, sin limitar su rescate ante una eventualidad, ni incurrir en el muy gravoso impuesto de un ilógico retiro total del ahorro para el solo usufructo de su rentabilidad.',
      highlight:
        'Permite usufructuar la rentabilidad del APV sin retirar el capital, evitando el impuesto que afecta al retiro total del ahorro.',
      flow: 'Renta base real de 6% anual, más una renta esporádica real entre 0,1% y 2,5% anual.',
      management:
        'Administración de Carteras Individuales (Ley 20.712). El capital de APV sigue en manos del inversionista, mientras el gestor actúa bajo un mandato que le permite reasignar el capital entre los instrumentos financieros elegibles, pero nunca girar de él. El mandato es revocable en cualquier momento por el inversionista.',
      composition: [
        'Acciones, de forma diversificada y estandarizada, de las industrias que están renovando el PIB mundial.',
        'Instrumentos de renta fija nacional de alta liquidez.',
        'Ambos componentes en conjunto neutralizan la inestabilidad de la renta variable para entregar un flujo recurrente y estable.',
      ],
      tax: 'El no retiro de por vida del saldo actual del APV —conformado por los aportes originales y los intereses devengados, ambos no tributados— hace que al no ser percibidos en vida por el contribuyente se omita el impuesto, lo que redunda en una mayor herencia para sus sucesores. Asimismo, la operación concurrente con Renta Heredable Estabilizada permite optimizar los impuestos totales, al complementarse los ingresos constitutivos de renta en exceso de una y en defecto de la otra.',
      accounting: null,
      managerComment:
        'Instrumento único que permite acceder a rentabilidades excepcionales. No busca los aciertos de corto plazo propios de las inversiones de capitalización, sino que busca capturar el rendimiento estructural de la renta variable a través del “filtrado estadístico” de su variabilidad.',
      risk: {
        payment:
          'El riesgo de no pago de la mensualidad corresponde a los períodos en que la inversión en renta variable no aumenta de precio durante un tiempo que excede la cantidad de meses de renta que se resguardan en la inversión de renta fija. A la luz de más de dos décadas analizadas, es muy menor, análogamente acomo lo es en Renta Heredable Estabilizada.',
        upside: null,
        variability: null,
        note:
          'La continuidad del pago queda demostrada por la entrega ininterrumpida del total de las 240 mensualidades de las últimas dos décadas, período que incluyó las condiciones más adversas de los últimos 100 años, como la crisis Subprime y la Pandemia.',
      },
      trackRecord:
        'Desempeño 2006-2026 (back testing renta base 6%): 240 de 240 mensualidades entregadas ininterrumpidamente.',
      timeRise: null,
      costs: [
        { concept: 'TAC Fija', value: '1,0%' },
        {
          concept: 'TAC Variable',
          value: '20% del exceso de rentabilidad sobre 6,0% real anual',
        },
      ],
      comparison: null,
      footnotes: [],
    },
  },
  {
    title: 'Capitalización de APV para Herencia',
    slogan: 'Multiplica por veces tu APV a heredar.',
    target: 'Dirigido a ex altos ejecutivos, empresarios, profesionales de muy larga carrera laboral, mayores de 60 años, que hayan acumulado un significativo APV y que no tengan considerado el retiro en vida de su capital ni su renta, pero que sí busquen un salto sobre las rentabilidades pasadas para incrementar la herencia.',
    aiSummary:
      'Pensado para ex altos ejecutivos, empresarios y profesionales de muy larga carrera laboral, mayores de 60 años, que han acumulado un APV significativo y no consideran retirar en vida ni su capital ni su renta, pero que buscan dar un salto sobre las rentabilidades pasadas para incrementar la herencia. Pone a disposición del inversionista una estrategia de capitalización que captura rendimientos estructurales de largo plazo propios de las inversiones no liquidables, que normalmente deben "mediocrizar" su rentabilidad para disminuir su variabilidad ante una eventual liquidación. Combina una estrategia de régimen, que invierte en un instrumento estandarizado representativo de las acciones de los sectores que están renovando el PIB mundial, con una estrategia de arranque opcional de desempeño determinístico. La comisión variable del gestor solo emerge de existir el excedente sobre lo que se hubiera obtenido permaneciendo en el instrumento previo.',
    href: '/archivos/Capitalización de APV.pdf',
    image: '/celeste.svg',
    accent: '#45B1E0',
    summary: {
      source: 'Capitalización de APV.pdf',
      purpose:
        'Poner a disposición del inversionista una estrategia disruptiva que, aprovechando la diferencia entre riesgo y variabilidad, capture rendimientos estructurales de largo plazo particulares a las inversiones no liquidables, que a diferencia de las liquidables requieren “mediocrizar” la rentabilidad en pos de disminuir su variabilidad frente a una eventual liquidación.',
      highlight:
        'La estrategia busca superar la rentabilidad que se hubiera obtenido permaneciendo en el instrumento de inversión previo. Su medida de efectividad corresponde al exceso sobre lo que se hubiera obtenido en este último, emergiendo la comisión variable para el gestor solo de existir tal excedente.',
      flow: null,
      management:
        'Administración de Carteras Individuales (Ley 20.712). El capital del APV sigue en manos del inversionista, mientras el gestor actúa bajo un mandato que le permite reasignar el capital entre los instrumentos financieros elegibles, pero nunca girar de él. El mandato es incondicional y revocable en todo momento.',
      composition: [
        'Estrategia de régimen: inversión en un instrumento estandarizado y representativo de las acciones de los sectores que están renovando el PIB mundial, cuya alta variabilidad se compensa con creces en el largo plazo por su alta rentabilidad media.',
        'Estrategia de arranque opcional, de desempeño determinístico, que cubre con certeza la inversión del efecto “secuencia” de una mala partida de la estrategia de largo plazo, aprovechando la circunstancia particular del mercado de renta fija actual.',
      ],
      tax: 'La capitalización vitalicia del APV, al no ejecutarse retiros en el futuro, hace que todos los intereses devengados y a devengar, así como los aportes originales (todos no tributados), nunca sean percibidos por el contribuyente y, por ende, no emerja el hecho gravado que haría recaer sobre dichos retiros un tributo con cargo a su propietario, liberándolo de todo impuesto a la renta.',
      accounting: null,
      managerComment:
        'El rendimiento a término de la estrategia de régimen, aun en los peores casos, supera (domina estocásticamente) a portfolios que “mediocrizan” la rentabilidad para estabilizar su retorno medio frente a una eventual liquidación, liquidación que paradójicamente se sabe que no ocurrirá.',
      risk: {
        payment: null,
        upside: null,
        variability:
          'El verdadero riesgo no corresponde a la variabilidad de la evolución de la inversión entre su inicio y su término, sino a la probabilidad de no alcanzar al término una rentabilidad mínima requerida. El riesgo de que este instrumento complete en el largo plazo un desempeño inferior a otras alternativas de menor variabilidad es prácticamente nulo.',
        note:
          'Si bien el riesgo objetivo sea prácticamente nulo, sí existen eventuales “ilusiones y desilusiones” emocionales a través del tiempo, que no pasan de ser ilusorias y que pueden hacerse sentir al inversionista muy rico o muy pobre en distintos momentos, sin relevancia alguna para la rentabilidad a término. No está afecta a doble tributación de herencia.',
      },
      trackRecord: null,
      timeRise:
        'El tiempo hasta alcanzar la rentabilidad media de régimen (Time Rise) se estima en alrededor de 3 años, aun en los cuales el desempeño determinístico de la estrategia de arranque podría superar ligeramente al desempeño previo.',
      costs: [
        { concept: 'TAC Fija', value: '0,5%' },
        {
          concept: 'TAC Variable',
          value: '20%',
          detail:
            'Prima de éxito aplicada sobre la rentabilidad acumulada que excediera en el mismo período la del instrumento en que se hubiera encontrado el APV antes del inicio del servicio.',
        },
        { concept: 'Comisión de entrada', value: '1,5%' },
      ],
      comparison: null,
      footnotes: [],
    },
  },
];
