/* Reels generados a partir del desarrollo teórico de cada tema. */
window.REELS = [
{
"id": "t1-1",
"tema": "T1",
"title": "Introducción a los amplificadores en 30 s",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Introducción a los amplificadores en 30 s",
"sub": "Objetivo: manejar ganancias en veces y en decibelios, entender el efecto de carga entre etapas y clasificar un…",
"d": 6,
"cap": "Objetivo: manejar ganancias en veces y en decibelios, entender el efecto de carga entre etapas y clasificar un amplificador por sus impedancias."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un amplificador es un dispositivo que magnifica una señal. La potencia que entrega a la salida…",
"Se caracteriza por tres cosas: su ganancia , su impedancia de entrada Z_{i} y su impedancia de…",
"Hay tres ganancias y no son intercambiables: de tensión A_{v}=v_{o}/v_{i}, de corriente…",
"El decibelio es una escala logarítmica. Para potencia, 10log; para tensión y corriente, 20log…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: manejar ganancias en veces y en decibelios, entender el efecto de carga entre…",
"Un amplificador es un dispositivo que magnifica una señal. La potencia que entrega a la…",
"Se caracteriza por tres cosas: su ganancia , su impedancia de entrada Z_{i} y su…"
],
"d": 7
}
]
},
{
"id": "t1-2",
"tema": "T1",
"title": "Qué hace un amplificador y por qué usamos…",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Qué hace un amplificador y por qué usamos decibelios",
"sub": "Un amplificador toma una señal pequeña y entrega una copia más grande, usando energía de la alimentación.",
"d": 6,
"cap": "Un amplificador toma una señal pequeña y entrega una copia más grande, usando energía de la alimentación."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un amplificador toma una señal pequeña y entrega una copia más grande, usando energía de la…",
"La ganancia es el cociente salida/entrada: de tensión A_{v}=v_{o}/v_{i}, de corriente A_{i} y…",
"Como las ganancias pueden valer desde 0,01 hasta 1 000 000, se usan decibelios , que…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un amplificador toma una señal pequeña y entrega una copia más grande, usando energía…",
"La ganancia es el cociente salida/entrada: de tensión A_{v}=v_{o}/v_{i}, de corriente…",
"Como las ganancias pueden valer desde 0,01 hasta 1 000 000, se usan decibelios , que…"
],
"d": 7
}
]
},
{
"id": "t1-3",
"tema": "T1",
"title": "Efecto de carga: por qué la ganancia «real» es…",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Efecto de carga: por qué la ganancia «real» es menor",
"sub": "Un amplificador no es una caja ideal.",
"d": 6,
"cap": "Un amplificador no es una caja ideal."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un amplificador no es una caja ideal.",
"A la entrada presenta una impedancia Z_{i} que forma un divisor con la resistencia de la…",
"A la salida se comporta como una fuente A_{v0}v_{i} con impedancia Z_{o}, y la carga Z_{L}…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un amplificador no es una caja ideal.",
"A la entrada presenta una impedancia Z_{i} que forma un divisor con la resistencia de…",
"A la salida se comporta como una fuente A_{v0}v_{i} con impedancia Z_{o}, y la carga…"
],
"d": 7
}
]
},
{
"id": "t1-4",
"tema": "T1",
"title": "Qué es un amplificador",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Qué es un amplificador",
"sub": "Un amplificador aumenta la amplitud de una señal sin cambiar su forma.",
"d": 6,
"cap": "Se describe por su ganancia , y su comportamiento real depende de la frecuencia y de la carga."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"A_{v,real}=A_v\\,\\frac{R_L}{R_L+R_o}\\cdot\\frac{R_i}{R_i+R_s}",
"A_v=\\frac{v_o}{v_i}\\qquad A_{dB}=20\\log_{10}|A_v|"
],
"alt": "A_{v,real}=A_{v}(R_{L})/(R_{L}+R_{o})·(R_{i})/(R_{i}+R_{s})",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Impedancia de entrada R_{i}: cuánto carga la fuente. Impedancia de salida R_{o}: cómo se…",
"Un amplificador ideal de tensión tiene R_{i} infinita y R_{o} nula."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Modelo del amplificador con fuentes",
"body": "Se representa con una fuente controlada A_{v} v_{i} en serie con R_{o}, y la entrada con R_{i}.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"A_{v,real}=A_{v}(R_{L})/(R_{L}+R_{o})·(R_{i})/(R_{i}+R_{s})",
"Un amplificador aumenta la amplitud de una señal sin cambiar su forma.",
"Impedancia de entrada R_{i}: cuánto carga la fuente. Impedancia de salida R_{o}: cómo…"
],
"d": 7
}
]
},
{
"id": "t1-5",
"tema": "T1",
"title": "Etapas en cascada",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Etapas en cascada",
"sub": "La ganancia total de varias etapas en cascada es el producto de las ganancias.",
"d": 6,
"cap": "La ganancia total de varias etapas en cascada es el producto de las ganancias."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La ganancia total de varias etapas en cascada es el producto de las ganancias.",
"En dB se suman.",
"Cada etapa debe tener impedancias compatibles con la siguiente, para no perder señal por carga."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"La ganancia total de varias etapas en cascada es el producto de las ganancias.",
"En dB se suman.",
"Cada etapa debe tener impedancias compatibles con la siguiente, para no perder señal…"
],
"d": 7
}
]
},
{
"id": "t1-6",
"tema": "T1",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Fórmulas y conceptos que hay que saber · Introducción a los…",
"sub": "Ganancias: A_{v}=(v_{o})/(v_{i}) · A_{i}=(i_{o})/(i_{i}) · A_{p}=(P_{o})/(P_{i})=A_{v}A_{i} Decibelios: Veces 0,5 0,707…",
"d": 6,
"cap": "Efecto de carga (etapa con Z_{o} cargada con Z_{L}): Divisor de entrada (fuente con resistencia R_{s}): Ganancia total de la cadena fuente →…"
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"A_{v}\\,[\\text{dB}]=20\\log_{10}\\left|\\frac{v_o}{v_i}\\right|,\\qquad\nA_{p}\\,[\\text{dB}]=10\\log_{10}\\frac{P_o}{P_i}",
"v_o=A_{v0}\\,v_i\\,\\frac{Z_L}{Z_o+Z_L},\\qquad\nA_{v,\\text{real}}=A_{v0}\\,\\frac{Z_L}{Z_o+Z_L}"
],
"alt": "A_{v}[dB]=20log_{10}|(v_{o})/(v_{i})|…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"v_i=v_s\\,\\frac{Z_i}{R_s+Z_i}",
"\\frac{v_L}{v_s}=\\frac{Z_i}{R_s+Z_i}\\cdot A_{v0}\\cdot\\frac{Z_L}{Z_o+Z_L}"
],
"alt": "v_{i}=v_{s}(Z_{i})/(R_{s}+Z_{i})",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "text",
"head": "Diapositivas de clase (7)",
"body": "Diapositivas de clase (7) Capturas de las diapositivas de clase de este tema.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"A_{v}[dB]=20log_{10}|(v_{o})/(v_{i})|, A_{p}[dB]=10log_{10}(P_{o})/(P_{i})",
"Ganancias: A_{v}=(v_{o})/(v_{i}) · A_{i}=(i_{o})/(i_{i}) ·…"
],
"d": 7
}
]
},
{
"id": "t1-7",
"tema": "T1",
"title": "Método paso a paso · Introducción a los…",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Método paso a paso · Introducción a los amplificadores",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Dibuja el modelo equivalente de cada etapa: Z_{i}, fuente dependiente A_{v0}v_{i} y Z_{o} en…",
"Aplica los divisores , uno a la entrada y otro a la salida de cada etapa. La ganancia real es…",
"Pasa a decibelios cuando haya varias etapas: sumar es más rápido y menos propenso a errores…",
"Comprueba los órdenes de magnitud : si Z_{i}≫ R_{s} y Z_{L}≫ Z_{o}, los divisores valen casi 1…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar 10log para tensiones o 20log para potencias. Tensión y corriente llevan 20; potencia lleva 10. Multiplicar las ganancias en dB . En decibelios se suman . Ignorar el efecto de carga y dar la ganancia en…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Dibuja el modelo equivalente de cada etapa: Z_{i}, fuente dependiente A_{v0}v_{i} y…",
"Aplica los divisores , uno a la entrada y otro a la salida de cada etapa. La ganancia…",
"Pasa a decibelios cuando haya varias etapas: sumar es más rápido y menos propenso a…"
],
"d": 7
}
]
},
{
"id": "t2-1",
"tema": "T2",
"title": "El amplificador operacional ideal en 30 s",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "El amplificador operacional ideal en 30 s",
"sub": "Objetivo: aplicar las dos reglas del AO ideal, reconocer la realimentación negativa y resolver cualquier circuito…",
"d": 6,
"cap": "Objetivo: aplicar las dos reglas del AO ideal, reconocer la realimentación negativa y resolver cualquier circuito lineal con cortocircuito virtual."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El amplificador operacional es un amplificador diferencial de ganancia enorme: amplifica la…",
"El AO ideal se define por cuatro propiedades: ganancia en lazo abierto infinita , impedancia…",
"De ahí salen las dos reglas de oro , que resuelven todos los circuitos del tema 3: Regla 1: no…",
"La regla 2 sólo vale con realimentación negativa . Es una consecuencia, no un axioma: si v_{o}…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: aplicar las dos reglas del AO ideal, reconocer la realimentación negativa y…",
"El amplificador operacional es un amplificador diferencial de ganancia enorme…",
"El AO ideal se define por cuatro propiedades: ganancia en lazo abierto infinita …"
],
"d": 7
}
]
},
{
"id": "t2-2",
"tema": "T2",
"title": "El amplificador operacional ideal en tres frases",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "El amplificador operacional ideal en tres frases",
"sub": "Un amplificador operacional es un amplificador diferencial de ganancia enorme: v_{o}=A_{OL}(v^{+}-v^{-}).",
"d": 6,
"cap": "Un amplificador operacional es un amplificador diferencial de ganancia enorme: v_{o}=A_{OL}(v^{+}-v^{-})."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un amplificador operacional es un amplificador diferencial de ganancia enorme…",
"Si A_{OL}→∞, cualquier diferencia mínima satura la salida; por eso, para trabajar en la zona…",
"Con ella, el circuito se auto-ajusta hasta que la diferencia entre las entradas es casi nula."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un amplificador operacional es un amplificador diferencial de ganancia enorme…",
"Si A_{OL}→∞, cualquier diferencia mínima satura la salida; por eso, para trabajar en la…",
"Con ella, el circuito se auto-ajusta hasta que la diferencia entre las entradas es casi…"
],
"d": 7
}
]
},
{
"id": "t2-3",
"tema": "T2",
"title": "Cómo resolver cualquier circuito con las reglas…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Cómo resolver cualquier circuito con las reglas de oro",
"sub": "Receta: (1) comprueba que hay realimentación negativa (de la salida a la entrada -); (2) escribe la tensión en la…",
"d": 6,
"cap": "Receta: (1) comprueba que hay realimentación negativa (de la salida a la entrada -); (2) escribe la tensión en la entrada + (suele ser 0 o la señal)…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Receta: (1) comprueba que hay realimentación negativa (de la salida a la entrada -); (2)…",
"Con realimentación negativa, A_{CL}=(A_{OL})/(1+β A_{OL})→1/β: el circuito sólo depende de las…",
"La cantidad de realimentación 1+β A_{OL} además reduce la distorsión y aumenta el ancho de…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Receta: (1) comprueba que hay realimentación negativa (de la salida a la entrada -)…",
"Con realimentación negativa, A_{CL}=(A_{OL})/(1+β A_{OL})→1/β: el circuito sólo depende…",
"La cantidad de realimentación 1+β A_{OL} además reduce la distorsión y aumenta el ancho…"
],
"d": 7
}
]
},
{
"id": "t2-4",
"tema": "T2",
"title": "Reglas del operacional ideal",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Reglas del operacional ideal",
"sub": "Con realimentación negativa, las dos entradas del operacional tienen la misma tensión y las corrientes de entrada son…",
"d": 6,
"cap": "Son las dos reglas que usamos para analizar circuitos."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"v_+=v_-\\qquad i_+=i_-=0"
],
"alt": "v_{+}=v_{-} i_{+}=i_{-}=0",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "text",
"head": "Por qué funciona la realimentación negativa",
"body": "La salida se lleva a la entrada inversora.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"v_{+}=v_{-} i_{+}=i_{-}=0",
"Con realimentación negativa, las dos entradas del operacional tienen la misma tensión y…"
],
"d": 7
}
]
},
{
"id": "t2-5",
"tema": "T2",
"title": "Análisis de un circuito inversor",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Análisis de un circuito inversor",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Escribe v_{-}=v_{+}=0 (la entrada no inversora a masa).",
"La corriente por R_{1} entra en la entrada inversora y no entra en el operacional: pasa toda…",
"Por tanto (v_{i})/(R_{1})=-(v_{o})/(R_{f}), es decir, A_{v}=-R_{f}/R_{1}."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Escribe v_{-}=v_{+}=0 (la entrada no inversora a masa).",
"La corriente por R_{1} entra en la entrada inversora y no entra en el operacional: pasa…",
"Por tanto (v_{i})/(R_{1})=-(v_{o})/(R_{f}), es decir, A_{v}=-R_{f}/R_{1}."
],
"d": 7
}
]
},
{
"id": "t2-6",
"tema": "T2",
"title": "Fórmulas y conceptos que hay que saber · El…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Fórmulas y conceptos que hay que saber · El amplificador…",
"sub": "Ecuación básica: v_{o}=A_{OL}(v^{+}-v^{-}), con A_{OL}→∞ en el ideal.",
"d": 6,
"cap": "Reglas de oro (sólo con realimentación negativa): Modos de señal: Saturación: la salida nunca supera la alimentación: V_{sat^{-}}≤ v_{o}≤…"
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"i^{+}=i^{-}=0\\qquad\\text{y}\\qquad v^{+}=v^{-}",
"v_d=v^{+}-v^{-}\\quad\\text{(diferencial)},\\qquad v_{cm}=\\frac{v^{+}+v^{-}}{2}\\quad\\text{(común)}"
],
"alt": "i^{+}=i^{-}=0 y v^{+}=v^{-}",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"v_o=A_d\\,v_d+A_{cm}\\,v_{cm}",
"A_{CL}=\\frac{A_{OL}}{1+\\beta A_{OL}}\\ \\xrightarrow{\\ A_{OL}\\to\\infty\\ }\\ \\frac{1}{\\beta}"
],
"alt": "v_{o}=A_{d}v_{d}+A_{cm}v_{cm}",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "text",
"head": "Diapositivas de clase (4)",
"body": "Diapositivas de clase (4) Capturas de las diapositivas de clase de este tema.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"i^{+}=i^{-}=0 y v^{+}=v^{-}",
"Ecuación básica: v_{o}=A_{OL}(v^{+}-v^{-}), con A_{OL}→∞ en el ideal."
],
"d": 7
}
]
},
{
"id": "t2-7",
"tema": "T2",
"title": "Método paso a paso · El amplificador…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Método paso a paso · El amplificador operacional ideal",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Comprueba que hay realimentación negativa: sigue el camino desde la salida y mira a qué…",
"Marca el nudo de masa virtual: si la entrada (+) está a masa, escribe 0 V en la (−).",
"Plantea la corriente en el nudo de la entrada inversora. Como no entra nada por el AO, toda la…",
"Despeja v_{o}. Ese es todo el método: una ecuación de nudo y despejar."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Aplicar v^{+}=v^{-} en un circuito sin realimentación negativa o con realimentación positiva. Ahí la salida está saturada y esa igualdad no se cumple. Olvidar que por las entradas no circula corriente y…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Comprueba que hay realimentación negativa: sigue el camino desde la salida y mira a qué…",
"Marca el nudo de masa virtual: si la entrada (+) está a masa, escribe 0 V en la (−).",
"Plantea la corriente en el nudo de la entrada inversora. Como no entra nada por el AO…"
],
"d": 7
}
]
},
{
"id": "t3-1",
"tema": "T3",
"title": "Aplicaciones lineales del operacional en 30 s",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Aplicaciones lineales del operacional en 30 s",
"sub": "Objetivo: reconocer y calcular las configuraciones lineales clásicas: inversor, no inversor, seguidor, sumador…",
"d": 6,
"cap": "Objetivo: reconocer y calcular las configuraciones lineales clásicas: inversor, no inversor, seguidor, sumador, restador, integrador, derivador e…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Todas las configuraciones de este tema se resuelven con las mismas dos reglas . Cambia el…",
"El inversor da -R_{2}/R_{1}, tiene impedancia de entrada R_{1} y permite ganancias menores que…",
"El seguidor de tensión es el no inversor con R_{2}=0 y R_{1}=∞: ganancia 1, entrada infinita y…",
"El sumador aprovecha la masa virtual: como el nudo inversor está a 0 V, cada entrada aporta su…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: reconocer y calcular las configuraciones lineales clásicas: inversor, no…",
"Todas las configuraciones de este tema se resuelven con las mismas dos reglas . Cambia…",
"El inversor da -R_{2}/R_{1}, tiene impedancia de entrada R_{1} y permite ganancias…"
],
"d": 7
}
]
},
{
"id": "t3-2",
"tema": "T3",
"title": "Un catálogo de circuitos con operacional",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Un catálogo de circuitos con operacional",
"sub": "Con unas pocas resistencias y condensadores el mismo operacional hace funciones distintas: inversor -R_{2}/R_{1}; no…",
"d": 6,
"cap": "Con unas pocas resistencias y condensadores el mismo operacional hace funciones distintas: inversor -R_{2}/R_{1}; no inversor 1+R_{2}/R_{1} (nunca…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Con unas pocas resistencias y condensadores el mismo operacional hace funciones distintas…",
"Todas se deducen aplicando las reglas de oro a un nodo: la corriente que llega por las…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Con unas pocas resistencias y condensadores el mismo operacional hace funciones…",
"Todas se deducen aplicando las reglas de oro a un nodo: la corriente que llega por las…"
],
"d": 7
}
]
},
{
"id": "t3-3",
"tema": "T3",
"title": "Integrador, derivador e instrumentación",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Integrador, derivador e instrumentación",
"sub": "En el integrador , un escalón de entrada V produce una rampa: v_{o}=-V/RCt; si la rampa llega a la saturación, se queda…",
"d": 6,
"cap": "En el integrador , un escalón de entrada V produce una rampa: v_{o}=-V/RCt; si la rampa llega a la saturación, se queda ahí (hay que descargar C con…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"En el integrador , un escalón de entrada V produce una rampa: v_{o}=-V/RCt; si la rampa llega…",
"El derivador ideal amplifica el ruido de alta frecuencia: en la práctica lleva una resistencia…",
"El amplificador de instrumentación (tres operacionales) tiene Z_{i} enorme y una ganancia…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"En el integrador , un escalón de entrada V produce una rampa: v_{o}=-V/RCt; si la rampa…",
"El derivador ideal amplifica el ruido de alta frecuencia: en la práctica lleva una…",
"El amplificador de instrumentación (tres operacionales) tiene Z_{i} enorme y una…"
],
"d": 7
}
]
},
{
"id": "t3-4",
"tema": "T3",
"title": "Aplicaciones lineales",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Aplicaciones lineales",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"v_o(t)=-\\frac{1}{RC}\\int v_i\\,\\mathrm dt"
],
"alt": "v_{o}(t)=-1/RC∫ v_{i}dt",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Amplificador no inversor: A_{v}=1+R_{f}/R_{1}.",
"Seguidor de tensión: A_{v}=1, con impedancia de entrada muy alta.",
"Sumador , restador , integrador (condensador en la realimentación) y derivador ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Integrador",
"body": "Con entrada constante, la salida crece linealmente.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"v_{o}(t)=-1/RC∫ v_{i}dt",
"Amplificador no inversor: A_{v}=1+R_{f}/R_{1}.",
"Seguidor de tensión: A_{v}=1, con impedancia de entrada muy alta."
],
"d": 7
}
]
},
{
"id": "t3-5",
"tema": "T3",
"title": "Condiciones de estabilidad",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Condiciones de estabilidad",
"sub": "Una realimentación negativa puede volverse inestable si la fase del lazo llega a -180^{°} con ganancia mayor que 1.",
"d": 6,
"cap": "Una realimentación negativa puede volverse inestable si la fase del lazo llega a -180^{°} con ganancia mayor que 1."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Una realimentación negativa puede volverse inestable si la fase del lazo llega a -180^{°} con…",
"El margen de fase, que debe ser de unos 45° o más, da seguridad."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Un integrador o un amplificador de alta ganancia pueden oscilar aunque en teoría sean estables. Comprueba el margen de fase.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Una realimentación negativa puede volverse inestable si la fase del lazo llega a…",
"El margen de fase, que debe ser de unos 45° o más, da seguridad."
],
"d": 7
}
]
},
{
"id": "t3-6",
"tema": "T3",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Fórmulas y conceptos que hay que saber · Aplicaciones…",
"sub": "Circuito Salida Z_{i} Nota Inversor v_{o}=-(R_{2})/(R_{1})v_{i} R_{1} admite |A|<1 No inversor…",
"d": 6,
"cap": "Con esto, cualquier circuito de este tema se resuelve igual que uno con resistencias, cambiando R por Z: Integrador práctico: R_{f} en paralelo con C…"
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"v_o=\\frac{R_4}{R_3+R_4}\\left(1+\\frac{R_2}{R_1}\\right)v_2-\\frac{R_2}{R_1}v_1",
"A_v(j\\omega)=-\\frac{Z_2(j\\omega)}{Z_1(j\\omega)}\\quad\\text{(inversor)},\\qquad\nA_v(j\\omega)=1+\\frac{Z_2(j\\omega)}{Z_1(j\\omega)}\\quad\\text{(no inversor)}"
],
"alt": "v_{o}=(R_{4})/(R_{3}+R_{4})(1+(R_{2})/(R_{1}))v_{2}-(R_{2})/…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "text",
"head": "Diapositivas de clase (14)",
"body": "Diapositivas de clase (14) Capturas de las diapositivas de clase de este tema.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"v_{o}=(R_{4})/(R_{3}+R_{4})(1+(R_{2})/(R_{1}))v_{2}-(R_{2})/(R_{1})v_{1}",
"Circuito Salida Z_{i} Nota Inversor v_{o}=-(R_{2})/(R_{1})v_{i} R_{1} admite |A|<1 No…"
],
"d": 7
}
]
},
{
"id": "t3-7",
"tema": "T3",
"title": "Método paso a paso · Aplicaciones lineales del…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Método paso a paso · Aplicaciones lineales del…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Identifica la configuración mirando por dónde entra la señal: si entra a la patilla (−) a…",
"Marca el cortocircuito virtual y escribe el potencial de las dos entradas.",
"Ecuación de nudo en la entrada inversora. Suma de corrientes que entran igual a suma de las…",
"Con varias fuentes, superposición: una a una, anulando las demás (fuentes de tensión a masa)."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar el signo menos del inversor, del sumador, del integrador y del derivador. Escribir la ganancia del no inversor como R_{2}/R_{1} en vez de 1+R_{2}/R_{1}. Nunca puede ser menor que 1. Aplicar la fórmula…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Identifica la configuración mirando por dónde entra la señal: si entra a la patilla (−)…",
"Marca el cortocircuito virtual y escribe el potencial de las dos entradas.",
"Ecuación de nudo en la entrada inversora. Suma de corrientes que entran igual a suma de…"
],
"d": 7
}
]
},
{
"id": "t4-1",
"tema": "T4",
"title": "Aplicaciones no lineales en 30 s",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Aplicaciones no lineales en 30 s",
"sub": "Objetivo: analizar comparadores, disparadores de Schmitt, comparadores de ventana y circuitos con diodos, y dibujar las…",
"d": 6,
"cap": "Objetivo: analizar comparadores, disparadores de Schmitt, comparadores de ventana y circuitos con diodos, y dibujar las formas de onda de salida."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Cuando el operacional trabaja sin realimentación o con realimentación positiva , la regla…",
"Un comparador simple pone la salida a +V_{sat} si v^{+}>v^{-} y a -V_{sat} si \\(v^{+} no…",
"El problema del comparador simple aparece con señales ruidosas: cerca del punto de cruce, el…",
"La solución es el disparador de Schmitt : se añade realimentación positiva , de modo que el…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: analizar comparadores, disparadores de Schmitt, comparadores de ventana y…",
"Cuando el operacional trabaja sin realimentación o con realimentación positiva , la…",
"Un comparador simple pone la salida a +V_{sat} si v^{+}>v^{-} y a -V_{sat} si \\(v^{+}…"
],
"d": 7
}
]
},
{
"id": "t4-2",
"tema": "T4",
"title": "Comparador: el operacional sin realimentación…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Comparador: el operacional sin realimentación negativa",
"sub": "Sin realimentación negativa (o con la señal comparada directamente), el operacional satura : si v^{+}>v^{-} la salida…",
"d": 6,
"cap": "Sin realimentación negativa (o con la señal comparada directamente), el operacional satura : si v^{+}>v^{-} la salida va a +V_{sat} y si no, a…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Sin realimentación negativa (o con la señal comparada directamente), el operacional satura …",
"Es un comparador : una decisión de 1 bit.",
"Con una referencia V_{ref}, la salida cambia cuando la señal cruza ese valor."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Sin realimentación negativa (o con la señal comparada directamente), el operacional…",
"Es un comparador : una decisión de 1 bit.",
"Con una referencia V_{ref}, la salida cambia cuando la señal cruza ese valor."
],
"d": 7
}
]
},
{
"id": "t4-3",
"tema": "T4",
"title": "Umbrales del Schmitt paso a paso",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Umbrales del Schmitt paso a paso",
"sub": "Para obtener los umbrales: (1) supón la salida en +V_{sat} y calcula la tensión en la entrada +: es el umbral superior…",
"d": 6,
"cap": "Para obtener los umbrales: (1) supón la salida en +V_{sat} y calcula la tensión en la entrada +: es el umbral superior V_{TH} (la salida cambiará…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Para obtener los umbrales: (1) supón la salida en +V_{sat} y calcula la tensión en la entrada…",
"En el Schmitt inversor (señal en la entrada -): V_{TH}=V_{sat}(R_{1})/(R_{1}+R_{2})…",
"En el no inversor : V_{TH}=V_{sat}(R_{1})/(R_{2})."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Para obtener los umbrales: (1) supón la salida en +V_{sat} y calcula la tensión en la…",
"En el Schmitt inversor (señal en la entrada -): V_{TH}=V_{sat}(R_{1})/(R_{1}+R_{2})…",
"En el no inversor : V_{TH}=V_{sat}(R_{1})/(R_{2})."
],
"d": 7
}
]
},
{
"id": "t4-4",
"tema": "T4",
"title": "Comparador",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Comparador",
"sub": "Un comparador compara dos tensiones y da una salida digital (alta o baja).",
"d": 6,
"cap": "No tiene realimentación negativa: se usa en lazo abierto, y el operacional satura."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"v_o=\\begin{cases}+V_{sat}&\\text{si }v_i>V_{ref}\\\\ -V_{sat}&\\text{si }v_i Schmitt inversor (señal en la (−), divisor \\(R_1\\)-\\(R_2\\) desde la salida a la (+)): \\[V_{TH}=+V_{sat}\\frac{R_1}{R_1+R_2},\\qquad V_{TL}=-V_{sat}\\frac{R_1}{R_1+R_2}",
"V_{TH}=+V_{sat}\\frac{R_1}{R_2},\\qquad V_{TL}=-V_{sat}\\frac{R_1}{R_2}"
],
"alt": "v_{o}=+V_{sat} siv_{i}>V_{ref} -V_{sat} siv_{i} Schmitt…",
"note": "En la entrada de referencia hay una fuente continua de −5 V.",
"d": 9,
"cap": "Obtén la función de transferencia v_{o}=f(v_{i})."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Mira a qué entrada llega la realimentación. A la (+): circuito no lineal, hay histéresis. Sin…",
"Supón un estado de salida (+V_{sat} por ejemplo) y calcula el potencial de la entrada no…",
"Iguala ese potencial al de la otra entrada para hallar el umbral de conmutación en ese estado.",
"Repite con el otro estado de salida para el segundo umbral."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"v_{o,\\max}=+(V_{Z2}+V_{D1}),\\qquad v_{o,\\min}=-(V_{Z1}+V_{D2})",
"T=2RC\\ln\\left(1+\\frac{2R_1}{R_2}\\right),\\qquad f=\\frac{1}{T}"
],
"alt": "v_{o,máx}=+(V_{Z2}+V_{D1}), v_{o,mín}=-(V_{Z1}+V_{D2})",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "text",
"head": "6 ¿Qué determina el ciclo de trabajo de la salida de un comparador?",
"body": "La posición del umbral respecto a la señal: con el umbral descentrado, los dos niveles duran tiempos distintos.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Aplicar v^{+}=v^{-} en un comparador. No hay realimentación negativa: la salida está saturada. Calcular un solo umbral en un Schmitt. Siempre hay dos , y el circuito conmuta en uno u otro según de dónde venga.…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"v_{o}=+V_{sat} siv_{i}>V_{ref} -V_{sat} siv_{i} Schmitt inversor (señal en la (−)…",
"Un comparador compara dos tensiones y da una salida digital (alta o baja).",
"Mira a qué entrada llega la realimentación. A la (+): circuito no lineal, hay…"
],
"d": 7
}
]
},
{
"id": "t4-5",
"tema": "T4",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Fórmulas y conceptos que hay que saber · Aplicaciones no…",
"sub": "Comparador simple con referencia V_{ref} en la entrada inversora: Schmitt no inversor (señal por R_{1} a la (+)…",
"d": 6,
"cap": "Hay que elegirla mayor que el ruido esperado."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"v_o=\\begin{cases}+V_{sat}&\\text{si }v_i>V_{ref}\\\\ -V_{sat}&\\text{si }v_i Schmitt inversor (señal en la (−), divisor \\(R_1\\)-\\(R_2\\) desde la salida a la (+)): \\[V_{TH}=+V_{sat}\\frac{R_1}{R_1+R_2},\\qquad V_{TL}=-V_{sat}\\frac{R_1}{R_1+R_2}",
"V_{TH}=+V_{sat}\\frac{R_1}{R_2},\\qquad V_{TL}=-V_{sat}\\frac{R_1}{R_2}"
],
"alt": "v_{o}=+V_{sat} siv_{i}>V_{ref} -V_{sat} siv_{i} Schmitt…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"v_{o,\\max}=+(V_{Z2}+V_{D1}),\\qquad v_{o,\\min}=-(V_{Z1}+V_{D2})",
"T=2RC\\ln\\left(1+\\frac{2R_1}{R_2}\\right),\\qquad f=\\frac{1}{T}"
],
"alt": "v_{o,máx}=+(V_{Z2}+V_{D1}), v_{o,mín}=-(V_{Z1}+V_{D2})",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "end",
"items": [
"v_{o}=+V_{sat} siv_{i}>V_{ref} -V_{sat} siv_{i} Schmitt inversor (señal en la (−)…",
"Comparador simple con referencia V_{ref} en la entrada inversora: Schmitt no inversor…"
],
"d": 7
}
]
},
{
"id": "t4-6",
"tema": "T4",
"title": "Método paso a paso · Aplicaciones no lineales",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Método paso a paso · Aplicaciones no lineales",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Mira a qué entrada llega la realimentación. A la (+): circuito no lineal, hay histéresis. Sin…",
"Supón un estado de salida (+V_{sat} por ejemplo) y calcula el potencial de la entrada no…",
"Iguala ese potencial al de la otra entrada para hallar el umbral de conmutación en ese estado.",
"Repite con el otro estado de salida para el segundo umbral."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Aplicar v^{+}=v^{-} en un comparador. No hay realimentación negativa: la salida está saturada. Calcular un solo umbral en un Schmitt. Siempre hay dos , y el circuito conmuta en uno u otro según de dónde venga.…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Mira a qué entrada llega la realimentación. A la (+): circuito no lineal, hay…",
"Supón un estado de salida (+V_{sat} por ejemplo) y calcula el potencial de la entrada…",
"Iguala ese potencial al de la otra entrada para hallar el umbral de conmutación en ese…"
],
"d": 7
}
]
},
{
"id": "t5-1",
"tema": "T5",
"title": "El amplificador operacional real en 30 s",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "El amplificador operacional real en 30 s",
"sub": "Objetivo: cuantificar las limitaciones de un AO real: ganancia y ancho de banda finitos, CMRR, offset, slew rate y…",
"d": 6,
"cap": "Objetivo: cuantificar las limitaciones de un AO real: ganancia y ancho de banda finitos, CMRR, offset, slew rate y corrientes de polarización."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El AO ideal del tema 2 es una aproximación excelente, pero cuando el circuito exige precisión…",
"Ganancia finita. A_{OL} no es infinita sino del orden de 10^{5}. El error que esto introduce…",
"Producto ganancia-ancho de banda (GBW). El AO está compensado internamente con un polo…",
"Slew rate. Es la velocidad máxima a la que la salida puede cambiar, en V/µs. A diferencia del…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: cuantificar las limitaciones de un AO real: ganancia y ancho de banda…",
"El AO ideal del tema 2 es una aproximación excelente, pero cuando el circuito exige…",
"Ganancia finita. A_{OL} no es infinita sino del orden de 10^{5}. El error que esto…"
],
"d": 7
}
]
},
{
"id": "t5-2",
"tema": "T5",
"title": "El operacional real: lo que el ideal no te…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "El operacional real: lo que el ideal no te cuenta",
"sub": "Un operacional real se desvía del ideal en cuatro cosas.",
"d": 6,
"cap": "Un operacional real se desvía del ideal en cuatro cosas."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un operacional real se desvía del ideal en cuatro cosas.",
"Ganancia finita y ancho de banda : A_{OL} cae con la frecuencia, de modo que el producto…",
"Cuanta más ganancia pidas, menos ancho de banda tienes."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un operacional real se desvía del ideal en cuatro cosas.",
"Ganancia finita y ancho de banda : A_{OL} cae con la frecuencia, de modo que el…",
"Cuanta más ganancia pidas, menos ancho de banda tienes."
],
"d": 7
}
]
},
{
"id": "t5-3",
"tema": "T5",
"title": "Cómo saber cuál es el límite de tu circuito",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Cómo saber cuál es el límite de tu circuito",
"sub": "Para decidir si un operacional vale para una aplicación, comprueba en orden : (1) ¿alcanza la ganancia a esa…",
"d": 6,
"cap": "Para decidir si un operacional vale para una aplicación, comprueba en orden : (1) ¿alcanza la ganancia a esa frecuencia? f_{max}=GBW/A_{CL}."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Para decidir si un operacional vale para una aplicación, comprueba en orden : (1) ¿alcanza la…",
"(2) ¿llega a esa amplitud y frecuencia sin limitar por slew rate? f_{max}=SR/(2π V_{p}).",
"(3) ¿el offset (con la ganancia de continua) cabe en el error permitido?"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Para decidir si un operacional vale para una aplicación, comprueba en orden : (1)…",
"(2) ¿llega a esa amplitud y frecuencia sin limitar por slew rate? f_{max}=SR/(2π V_{p}).",
"(3) ¿el offset (con la ganancia de continua) cabe en el error permitido?"
],
"d": 7
}
]
},
{
"id": "t5-4",
"tema": "T5",
"title": "El operacional real",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "El operacional real",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\mathrm{GBW}=A_{v}\\cdot f_{-3dB}"
],
"alt": "GBW=A_{v}· f_{-3dB}",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Ganancia finita (en lazo abierto, unas 10^{5} a 10^{6}): el error entre entradas es pequeño…",
"Tensión de offset : aunque la entrada sea cero, la salida no lo es. Se compensa o se elige un…",
"Corrientes de polarización y offset de corriente: pequeñas, pero que producen error en…",
"Slew rate (velocidad de respuesta, V/µs): limita la pendiente de la señal de salida en grandes…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Ganancia-ancho de banda",
"body": "En configuración inversora o no inversora, el ancho de banda es GBW/A_{cl}.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"GBW=A_{v}· f_{-3dB}",
"Ganancia finita (en lazo abierto, unas 10^{5} a 10^{6}): el error entre entradas es…",
"Tensión de offset : aunque la entrada sea cero, la salida no lo es. Se compensa o se…"
],
"d": 7
}
]
},
{
"id": "t5-5",
"tema": "T5",
"title": "Efecto del slew rate",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Efecto del slew rate",
"sub": "Para una señal senoidal de amplitud V_{p} y frecuencia f, la máxima pendiente es 2π f V_{p}.",
"d": 6,
"cap": "Para una señal senoidal de amplitud V_{p} y frecuencia f, la máxima pendiente es 2π f V_{p}."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"f_{max}=\\frac{\\mathrm{SR}}{2\\pi V_p}"
],
"alt": "f_{max}=SR/(2π V_{p})",
"note": "Para una señal senoidal de amplitud V_{p} y frecuencia f, la máxima pendiente es 2π f V_{p}.",
"d": 9,
"cap": "Si supera el slew rate, la señal se deforma en forma de triángulo."
},
{
"t": "end",
"items": [
"f_{max}=SR/(2π V_{p})",
"Para una señal senoidal de amplitud V_{p} y frecuencia f, la máxima pendiente es 2π f…",
"Si supera el slew rate, la señal se deforma en forma de triángulo."
],
"d": 7
}
]
},
{
"id": "t5-6",
"tema": "T5",
"title": "Fórmulas y conceptos que hay que saber · El…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Fórmulas y conceptos que hay que saber · El amplificador…",
"sub": "Ganancia de lazo cerrado con A_{OL} finita (no inversor): Producto ganancia-ancho de banda: Slew rate: donde V_{p} es…",
"d": 6,
"cap": "Si f>f_{máx}, una senoide sale triangular ."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"A_{CL}=\\frac{A_{OL}}{1+\\beta A_{OL}}\\approx\\frac{1}{\\beta}\\left(1-\\frac{1}{\\beta A_{OL}}\\right),\\qquad\n\\varepsilon\\approx\\frac{A_{CL,\\text{ideal}}}{A_{OL}}",
"GBW=A_{CL}\\cdot BW=\\text{constante}\\qquad\\Rightarrow\\qquad BW=\\frac{GBW}{A_{CL}}"
],
"alt": "A_{CL}=(A_{OL})/(1+β A_{OL})≈1/β(1-1/(β A_{OL}))…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"SR=\\left.\\frac{dv_o}{dt}\\right|_{\\max}\\ [\\text{V}/\\mu\\text{s}],\\qquad\nf_{\\max}=\\frac{SR}{2\\pi V_p}",
"CMRR=\\frac{A_d}{A_{cm}},\\qquad CMRR_{dB}=20\\log_{10}\\frac{A_d}{A_{cm}}"
],
"alt": "SR=.(dv_{o})/dt|_{máx} [V/μs], f_{máx}=SR/(2π V_{p})",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "text",
"head": "Diapositivas de clase (25)",
"body": "Diapositivas de clase (25) Capturas de las diapositivas de clase de este tema.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"A_{CL}=(A_{OL})/(1+β A_{OL})≈1/β(1-1/(β A_{OL})), ε≈(A_{CL,ideal})/(A_{OL})",
"Ganancia de lazo cerrado con A_{OL} finita (no inversor): Producto ganancia-ancho de…"
],
"d": 7
}
]
},
{
"id": "t5-7",
"tema": "T5",
"title": "Método paso a paso · El amplificador…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Método paso a paso · El amplificador operacional real",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Identifica qué limitación domina antes de calcular: si la señal es pequeña y rápida, el GBW…",
"Para el ancho de banda: BW=GBW/A_{CL}, usando la ganancia de ruido (la del no inversor…",
"Para el slew rate: compara 2π f V_{p} con SR. Si lo supera, la salida se distorsiona aunque la…",
"Para el CMRR: pasa los dB a veces (10^{dB/20}) y calcula el error como A_{d}v_{cm}/CMRR."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar BW=GBW/A_{CL} con la ganancia del inversor R_{2}/R_{1}. Hay que usar la ganancia de ruido 1+R_{2}/R_{1}. Confundir el límite de GBW (pequeña señal, depende de la ganancia) con el de slew rate (gran señal…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Identifica qué limitación domina antes de calcular: si la señal es pequeña y rápida, el…",
"Para el ancho de banda: BW=GBW/A_{CL}, usando la ganancia de ruido (la del no inversor…",
"Para el slew rate: compara 2π f V_{p} con SR. Si lo supera, la salida se distorsiona…"
],
"d": 7
}
]
},
{
"id": "t5-8",
"tema": "T5",
"title": "Ancho de banda de un no inversor, paso a paso",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Ancho de banda de un no inversor, paso a paso",
"sub": "Un operacional real tiene una ganancia que cae con la frecuencia.",
"d": 6,
"cap": "Un operacional real tiene una ganancia que cae con la frecuencia."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un operacional real tiene una ganancia que cae con la frecuencia.",
"Con un modelo de un solo polo y el producto ganancia-ancho de banda (GBW), el ancho de banda…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar la ganancia de lazo abierto como ganancia del amplificador. Olvidar que el ancho de banda cae al aumentar la ganancia: el producto es constante. Confundir β = R₁/(R₁ + R_f) con R_f/R₁.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Un operacional real tiene una ganancia que cae con la frecuencia.",
"Con un modelo de un solo polo y el producto ganancia-ancho de banda (GBW), el ancho de…"
],
"d": 7
}
]
},
{
"id": "t6-1",
"tema": "T6",
"title": "Diagramas de Bode y filtros en 30 s",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Diagramas de Bode y filtros en 30 s",
"sub": "Objetivo: dibujar el diagrama de Bode asintótico de cualquier función de transferencia y diseñar filtros activos de…",
"d": 6,
"cap": "Objetivo: dibujar el diagrama de Bode asintótico de cualquier función de transferencia y diseñar filtros activos de primer orden."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un circuito con condensadores o bobinas tiene una ganancia que depende de la frecuencia . El…",
"La gracia del Bode es que, con ejes logarítmicos, multiplicar se convierte en sumar : la…",
"Cada polo simple aporta, a partir de su frecuencia de corte, una pendiente de −20 dB/década y…",
"En la frecuencia de corte exacta, el módulo real está 3 dB por debajo de la asíntota y la fase…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: dibujar el diagrama de Bode asintótico de cualquier función de transferencia…",
"Un circuito con condensadores o bobinas tiene una ganancia que depende de la frecuencia…",
"La gracia del Bode es que, con ejes logarítmicos, multiplicar se convierte en sumar …"
],
"d": 7
}
]
},
{
"id": "t6-2",
"tema": "T6",
"title": "Bode: dibujar una respuesta en frecuencia a mano",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Bode: dibujar una respuesta en frecuencia a mano",
"sub": "El diagrama de Bode representa el módulo (en dB) y la fase de G(jω) frente a la frecuencia (escala logarítmica).",
"d": 6,
"cap": "El diagrama de Bode representa el módulo (en dB) y la fase de G(jω) frente a la frecuencia (escala logarítmica)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El diagrama de Bode representa el módulo (en dB) y la fase de G(jω) frente a la frecuencia…",
"Se pone la función de transferencia en forma normalizada : constante K × ceros (1+jω/ω_{z}) /…",
"Cada factor aporta una pieza sencilla y las piezas se suman en dB : la constante da 20log|K|…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El diagrama de Bode representa el módulo (en dB) y la fase de G(jω) frente a la…",
"Se pone la función de transferencia en forma normalizada : constante K × ceros…",
"Cada factor aporta una pieza sencilla y las piezas se suman en dB : la constante da…"
],
"d": 7
}
]
},
{
"id": "t6-3",
"tema": "T6",
"title": "Pasos para trazar y leer un Bode",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Pasos para trazar y leer un Bode",
"sub": "Receta: (1) normaliza y localiza todas las frecuencias de corte, ordenadas; (2) el módulo inicial es 20log|K| (más la…",
"d": 6,
"cap": "Receta: (1) normaliza y localiza todas las frecuencias de corte, ordenadas; (2) el módulo inicial es 20log|K| (más la recta del origen si la hay)…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Receta: (1) normaliza y localiza todas las frecuencias de corte, ordenadas; (2) el módulo…",
"Aplicación a filtros: un RC paso bajo tiene f_{c}=1/(2π RC); un filtro activo inversor paso…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Receta: (1) normaliza y localiza todas las frecuencias de corte, ordenadas; (2) el…",
"Aplicación a filtros: un RC paso bajo tiene f_{c}=1/(2π RC); un filtro activo inversor…"
],
"d": 7
}
]
},
{
"id": "t6-4",
"tema": "T6",
"title": "Escala logarítmica y diagramas de Bode",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Escala logarítmica y diagramas de Bode",
"sub": "Un diagrama de Bode representa la ganancia en dB y la fase en grados frente al logaritmo de la frecuencia.",
"d": 6,
"cap": "Así una cadena de polos y ceros se dibuja como líneas rectas."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Polo de primer orden: la ganancia cae 20 dB/década a partir de su frecuencia de corte, y la…",
"Cero : la ganancia sube 20 dB/década, y la fase sube 90°."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Trazado asintótico",
"body": "Calcula la ganancia en continua (asíntota horizontal).",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"Un diagrama de Bode representa la ganancia en dB y la fase en grados frente al…",
"Polo de primer orden: la ganancia cae 20 dB/década a partir de su frecuencia de corte…",
"Cero : la ganancia sube 20 dB/década, y la fase sube 90°."
],
"d": 7
}
]
},
{
"id": "t6-5",
"tema": "T6",
"title": "Filtros",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Filtros",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Paso bajo de primer orden: H(s)=1/(1+s/ω_{c}).",
"Paso alto : H(s)=(s/ω_{c})/(1+s/ω_{c}).",
"Paso banda : combina un paso alto y un paso bajo."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Los filtros de orden superior tienen pendiente de 40 dB/década por cada dos polos. El factor de calidad Q controla el pico de resonancia.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Paso bajo de primer orden: H(s)=1/(1+s/ω_{c}).",
"Paso alto : H(s)=(s/ω_{c})/(1+s/ω_{c}).",
"Paso banda : combina un paso alto y un paso bajo."
],
"d": 7
}
]
},
{
"id": "t6-6",
"tema": "T6",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Fórmulas y conceptos que hay que saber · Diagramas de Bode…",
"sub": "Forma normalizada de una función de transferencia: Módulo y fase: |G|_{dB}=20log…",
"d": 6,
"cap": "Reglas de trazado: Elemento Pendiente Fase En ω_{c} Constante K 0 0° (o 180° si K<0) 20log|K| Polo simple −20 dB/déc 0° → −90° −3 dB, −45° Cero…"
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"G(j\\omega)=K\\,\\frac{\\left(1+\\dfrac{j\\omega}{\\omega_{z1}}\\right)\\cdots}{(j\\omega)^{m}\\left(1+\\dfrac{j\\omega}{\\omega_{p1}}\\right)\\cdots}",
"G(j\\omega)=-\\frac{R_2/R_1}{1+j\\omega R_2C},\\qquad f_c=\\frac{1}{2\\pi R_2C}"
],
"alt": "G(jω)=K((1+jω/(ω_{z1}))⋯)/((jω)^{m}(1+jω/(ω_{p1}))⋯)",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"G(j\\omega)=-\\frac{j\\omega R_2C}{1+j\\omega R_1C},\\qquad f_c=\\frac{1}{2\\pi R_1C}"
],
"alt": "G(jω)=-(jω R_{2}C)/(1+jω R_{1}C), f_{c}=1/(2π R_{1}C)",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "text",
"head": "Diapositivas de clase (30)",
"body": "Diapositivas de clase (30) Capturas de las diapositivas de clase de este tema.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"G(jω)=K((1+jω/(ω_{z1}))⋯)/((jω)^{m}(1+jω/(ω_{p1}))⋯)",
"Forma normalizada de una función de transferencia: Módulo y fase: |G|_{dB}=20log…"
],
"d": 7
}
]
},
{
"id": "t6-7",
"tema": "T6",
"title": "Método paso a paso · Diagramas de Bode y filtros",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Método paso a paso · Diagramas de Bode y filtros",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Escribe G(jω) en forma normalizada , con todos los paréntesis en la forma 1+jω/ω_{c}. Este…",
"Identifica K, los ceros y los polos y calcula sus frecuencias de corte.",
"Dibuja la asíntota de baja frecuencia: una horizontal en 20log|K|, o una recta de pendiente…",
"Recorre el eje de frecuencias de izquierda a derecha y, en cada frecuencia de corte, cambia la…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "No normalizar antes de dibujar. 1/(R+jω L) no tiene su corte en ω=L: hay que sacar factor común R para dejar 1+jω L/R. Confundir ω con f. En el eje suele ir f y en las fórmulas ω=2π f. Dibujar las pendientes…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Escribe G(jω) en forma normalizada , con todos los paréntesis en la forma 1+jω/ω_{c}.…",
"Identifica K, los ceros y los polos y calcula sus frecuencias de corte.",
"Dibuja la asíntota de baja frecuencia: una horizontal en 20log|K|, o una recta de…"
],
"d": 7
}
]
},
{
"id": "t6-8",
"tema": "T6",
"title": "Diagrama de Bode de un filtro RC, paso a paso",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Diagrama de Bode de un filtro RC, paso a paso",
"sub": "Un filtro de primer orden se dibuja con dos asíntotas y un punto en la frecuencia de corte; aquí con números concretos.",
"d": 6,
"cap": "Un filtro de primer orden se dibuja con dos asíntotas y un punto en la frecuencia de corte; aquí con números concretos."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un filtro de primer orden se dibuja con dos asíntotas y un punto en la frecuencia de corte…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un filtro de primer orden se dibuja con dos asíntotas y un punto en la frecuencia de…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 7
}
]
},
{
"id": "t7-1",
"tema": "T7",
"title": "Cuadripolos en 30 s",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Cuadripolos en 30 s",
"sub": "Objetivo: caracterizar una red de dos puertas con parámetros z, y, h o g, elegir el juego adecuado y convertir entre…",
"d": 6,
"cap": "Objetivo: caracterizar una red de dos puertas con parámetros z, y, h o g, elegir el juego adecuado y convertir entre ellos."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un cuadripolo o red de dos puertas es cualquier circuito con dos terminales de entrada y dos…",
"De esas cuatro, dos son independientes y dos dependientes. Según cuáles se elijan salen los…",
"Los parámetros z (impedancia) toman las corrientes como independientes; los y (admitancia)…",
"Cada parámetro se mide anulando una variable: poner a cero una corriente significa dejar esa…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: caracterizar una red de dos puertas con parámetros z, y, h o g, elegir el…",
"Un cuadripolo o red de dos puertas es cualquier circuito con dos terminales de entrada…",
"De esas cuatro, dos son independientes y dos dependientes. Según cuáles se elijan salen…"
],
"d": 7
}
]
},
{
"id": "t7-2",
"tema": "T7",
"title": "Cuadripolo: tratar una red como una caja con…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Cuadripolo: tratar una red como una caja con dos puertos",
"sub": "Un cuadripolo es una red con dos puertos (entrada y salida) descrita sólo por lo que ocurre en los terminales…",
"d": 6,
"cap": "Un cuadripolo es una red con dos puertos (entrada y salida) descrita sólo por lo que ocurre en los terminales: tensiones v_{1},v_{2} y corrientes…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un cuadripolo es una red con dos puertos (entrada y salida) descrita sólo por lo que ocurre en…",
"Dos de estas cuatro magnitudes son las incógnitas y las otras dos los datos: según cuáles, hay…",
"Parámetros z (impedancias, medidos con puertos en abierto): v_{1}=z_{11}i_{1}+z_{12}i_{2}…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un cuadripolo es una red con dos puertos (entrada y salida) descrita sólo por lo que…",
"Dos de estas cuatro magnitudes son las incógnitas y las otras dos los datos: según…",
"Parámetros z (impedancias, medidos con puertos en abierto)…"
],
"d": 7
}
]
},
{
"id": "t7-3",
"tema": "T7",
"title": "Cómo medir parámetros y cargar un cuadripolo",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Cómo medir parámetros y cargar un cuadripolo",
"sub": "Cada parámetro se obtiene anulando una variable: z_{11}=v_{1}/i_{1} con i_{2}=0 (puerto 2 en abierto)…",
"d": 6,
"cap": "Cada parámetro se obtiene anulando una variable: z_{11}=v_{1}/i_{1} con i_{2}=0 (puerto 2 en abierto); y_{11}=i_{1}/v_{1} con v_{2}=0 (puerto 2 en…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Cada parámetro se obtiene anulando una variable: z_{11}=v_{1}/i_{1} con i_{2}=0 (puerto 2 en…",
"Para circuitos sencillos se obtienen por inspección (la red en T da z_{11}=R_{1}+R_{3}…",
"Si el cuadripolo es recíproco , z_{12}=z_{21}."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Cada parámetro se obtiene anulando una variable: z_{11}=v_{1}/i_{1} con i_{2}=0 (puerto…",
"Para circuitos sencillos se obtienen por inspección (la red en T da z_{11}=R_{1}+R_{3}…",
"Si el cuadripolo es recíproco , z_{12}=z_{21}."
],
"d": 7
}
]
},
{
"id": "t7-4",
"tema": "T7",
"title": "Cuadripolo",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Cuadripolo",
"sub": "Un cuadripolo es una red con dos puertos (entrada y salida).",
"d": 6,
"cap": "Se describe con parámetros que relacionan tensiones y corrientes de los dos puertos."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"v_1=h_{11}i_1+h_{12}v_2\\qquad i_2=h_{21}i_1+h_{22}v_2"
],
"alt": "v_{1}=h_{11}i_{1}+h_{12}v_{2} i_{2}=h_{21}i_{1}+h_{22}v_{2}",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Parámetros h (híbridos): muy usados para transistores en pequeña señal.",
"Parámetros y y z : admitancia e impedancia.",
"Parámetros de transmisión (ABCD) : útiles para cadenas en cascada."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Parámetros h",
"body": "h_{11} es la impedancia de entrada en cortocircuito; h_{21} es la ganancia de corriente directa.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"v_{1}=h_{11}i_{1}+h_{12}v_{2} i_{2}=h_{21}i_{1}+h_{22}v_{2}",
"Un cuadripolo es una red con dos puertos (entrada y salida).",
"Parámetros h (híbridos): muy usados para transistores en pequeña señal."
],
"d": 7
}
]
},
{
"id": "t7-5",
"tema": "T7",
"title": "Modelo de pequeña señal del BJT",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Modelo de pequeña señal del BJT",
"sub": "Para señal alterna pequeña, el transistor se sustituye por su modelo lineal: resistencia r_{π} entre base y emisor y…",
"d": 6,
"cap": "Para señal alterna pequeña, el transistor se sustituye por su modelo lineal: resistencia r_{π} entre base y emisor y una fuente de corriente g_{m}…"
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"g_m=\\frac{I_C}{V_T}\\qquad r_\\pi=\\frac{\\beta}{g_m}"
],
"alt": "g_{m}=(I_{C})/(V_{T}) r_{π}=β/(g_{m})",
"note": "Las fuentes de continua se anulan.",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "text",
"head": "Cuidado",
"body": "El modelo de pequeña señal solo vale si la amplitud es pequeña. Con señales grandes el transistor se sale de la zona lineal.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"g_{m}=(I_{C})/(V_{T}) r_{π}=β/(g_{m})",
"Para señal alterna pequeña, el transistor se sustituye por su modelo lineal…",
"Las fuentes de continua se anulan."
],
"d": 7
}
]
},
{
"id": "t7-6",
"tema": "T7",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Fórmulas y conceptos que hay que saber · Cuadripolos",
"sub": "Parámetros z (circuito abierto): Parámetros y (cortocircuito): Parámetros h (híbridos): Parámetros g (híbridos…",
"d": 6,
"cap": "Notación del transistor en emisor común: h_{ie}=h_{11}, h_{re}=h_{12}, h_{fe}=h_{21}=β, h_{oe}=h_{22}."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\begin{cases}v_1=z_{11}i_1+z_{12}i_2\\\\ v_2=z_{21}i_1+z_{22}i_2\\end{cases}\\qquad\nz_{11}=\\left.\\frac{v_1}{i_1}\\right|_{i_2=0},\\quad z_{12}=\\left.\\frac{v_1}{i_2}\\right|_{i_1=0}",
"\\begin{cases}i_1=y_{11}v_1+y_{12}v_2\\\\ i_2=y_{21}v_1+y_{22}v_2\\end{cases}\\qquad\ny_{11}=\\left.\\frac{i_1}{v_1}\\right|_{v_2=0},\\quad y_{21}=\\left.\\frac{i_2}{v_1}\\right|_{v_2=0}"
],
"alt": "v_{1}=z_{11}i_{1}+z_{12}i_{2} v_{2}=z_{21}i_{1}+z_{22}i_{2}…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"\\begin{cases}v_1=h_{11}i_1+h_{12}v_2\\\\ i_2=h_{21}i_1+h_{22}v_2\\end{cases}",
"h_{11}=\\left.\\frac{v_1}{i_1}\\right|_{v_2=0}\\ [\\Omega],\\quad\nh_{12}=\\left.\\frac{v_1}{v_2}\\right|_{i_1=0},\\quad\nh_{21}=\\left.\\frac{i_2}{i_1}\\right|_{v_2=0},\\quad\nh_{22}=\\left.\\frac{i_2}{v_2}\\right|_{i_1=0}\\ [\\text{S}]"
],
"alt": "v_{1}=h_{11}i_{1}+h_{12}v_{2} i_{2}=h_{21}i_{1}+h_{22}v_{2}",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "text",
"head": "Diapositivas de clase (12)",
"body": "Diapositivas de clase (12) Capturas de las diapositivas de clase de este tema.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"v_{1}=z_{11}i_{1}+z_{12}i_{2} v_{2}=z_{21}i_{1}+z_{22}i_{2}…",
"Parámetros z (circuito abierto): Parámetros y (cortocircuito): Parámetros h (híbridos)…"
],
"d": 7
}
]
},
{
"id": "t7-7",
"tema": "T7",
"title": "Método paso a paso · Cuadripolos",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Método paso a paso · Cuadripolos",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Elige el juego de parámetros que pida el enunciado, o el que haga más cómodas las condiciones…",
"Escribe las dos ecuaciones del juego elegido.",
"Anula una variable cada vez: corriente nula = puerta abierta ; tensión nula = puerta…",
"Resuelve el circuito resultante, que siempre es más sencillo que el original, y despeja el…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Confundir «anular la corriente» con cortocircuitar. Corriente nula es circuito abierto ; tensión nula es cortocircuito . Equivocar el signo de i_{2} . El convenio habitual toma las dos corrientes entrando al…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Elige el juego de parámetros que pida el enunciado, o el que haga más cómodas las…",
"Escribe las dos ecuaciones del juego elegido.",
"Anula una variable cada vez: corriente nula = puerta abierta ; tensión nula = puerta…"
],
"d": 7
}
]
},
{
"id": "t8-1",
"tema": "T8",
"title": "Respuesta en frecuencia de amplificadores con…",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Respuesta en frecuencia de amplificadores con transistores…",
"sub": "Objetivo: calcular las frecuencias de corte inferior y superior de un amplificador con transistores, aplicar el teorema…",
"d": 6,
"cap": "Objetivo: calcular las frecuencias de corte inferior y superior de un amplificador con transistores, aplicar el teorema de Miller y el método de las…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un amplificador con transistores tiene una banda plana entre dos frecuencias de corte. Por…",
"Esa es la idea que ordena todo el tema: dos familias de condensadores actuando en dos extremos…",
"En baja frecuencia , cada condensador de acoplamiento o desacoplo aporta un cero en el origen…",
"El condensador de desacoplo de emisor suele ser el dominante, porque la resistencia que ve es…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: calcular las frecuencias de corte inferior y superior de un amplificador con…",
"Un amplificador con transistores tiene una banda plana entre dos frecuencias de corte.…",
"Esa es la idea que ordena todo el tema: dos familias de condensadores actuando en dos…"
],
"d": 7
}
]
},
{
"id": "t8-2",
"tema": "T8",
"title": "Del transistor al modelo de pequeña señal",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Del transistor al modelo de pequeña señal",
"sub": "Para señales pequeñas el transistor bipolar se sustituye por un modelo lineal alrededor de su punto de trabajo.",
"d": 6,
"cap": "Para señales pequeñas el transistor bipolar se sustituye por un modelo lineal alrededor de su punto de trabajo."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Para señales pequeñas el transistor bipolar se sustituye por un modelo lineal alrededor de su…",
"Todo depende de la corriente de colector en reposo I_{C}: la transconductancia…",
"Con ese modelo, un emisor común con R_{E} desacoplada tiene ganancia…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Para señales pequeñas el transistor bipolar se sustituye por un modelo lineal alrededor…",
"Todo depende de la corriente de colector en reposo I_{C}: la transconductancia…",
"Con ese modelo, un emisor común con R_{E} desacoplada tiene ganancia…"
],
"d": 7
}
]
},
{
"id": "t8-3",
"tema": "T8",
"title": "Respuesta en frecuencia: condensadores de…",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Respuesta en frecuencia: condensadores de acoplo y efecto…",
"sub": "Cada condensador forma, con la resistencia que «ve», un filtro paso alto con f=1/(2π R_{vista}C).",
"d": 6,
"cap": "Cada condensador forma, con la resistencia que «ve», un filtro paso alto con f=1/(2π R_{vista}C)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Cada condensador forma, con la resistencia que «ve», un filtro paso alto con f=1/(2π…",
"Los de acoplo (entrada y salida) y el de desacoplo de emisor fijan la frecuencia de corte…",
"Para saber qué resistencia ve cada uno, apaga las fuentes y mira desde sus terminales : C_{s}…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Cada condensador forma, con la resistencia que «ve», un filtro paso alto con f=1/(2π…",
"Los de acoplo (entrada y salida) y el de desacoplo de emisor fijan la frecuencia de…",
"Para saber qué resistencia ve cada uno, apaga las fuentes y mira desde sus terminales …"
],
"d": 7
}
]
},
{
"id": "t8-4",
"tema": "T8",
"title": "Por qué importa la frecuencia en un transistor",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Por qué importa la frecuencia en un transistor",
"sub": "Los transistores tienen capacidades internas.",
"d": 6,
"cap": "A altas frecuencias, esas capacidades desvían la señal y la ganancia cae."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"C_M=C_{\\mu}\\,(1+|A_v|)"
],
"alt": "C_{M}=C_{μ}(1+|A_{v}|)",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Efecto Miller : una capacidad entre entrada y salida se multiplica por la ganancia. Es el…",
"Frecuencia de transición f_{T}: frecuencia a la que la ganancia de corriente vale 1."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Capacidad de Miller",
"body": "Una capacidad pequeña entre colector y base se ve, en la entrada, como una capacidad mucho mayor.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"C_{M}=C_{μ}(1+|A_{v}|)",
"Los transistores tienen capacidades internas.",
"Efecto Miller : una capacidad entre entrada y salida se multiplica por la ganancia. Es…"
],
"d": 7
}
]
},
{
"id": "t8-5",
"tema": "T8",
"title": "Ancho de banda de una etapa",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Ancho de banda de una etapa",
"sub": "Para varias etapas, el ancho de banda total es menor que el de cada una: las frecuencias de corte se combinan.",
"d": 6,
"cap": "Para varias etapas, el ancho de banda total es menor que el de cada una: las frecuencias de corte se combinan."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"f_H=\\frac{1}{2\\pi\\,R_{eq}\\,C}"
],
"alt": "f_{H}=1/(2πR_{eq}C)",
"note": "Para varias etapas, el ancho de banda total es menor que el de cada una: las frecuencias de corte se combinan.",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "end",
"items": [
"f_{H}=1/(2πR_{eq}C)",
"Para varias etapas, el ancho de banda total es menor que el de cada una: las…"
],
"d": 7
}
]
},
{
"id": "t8-6",
"tema": "T8",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Fórmulas y conceptos que hay que saber · Respuesta en…",
"sub": "Modelo del transistor en baja y media frecuencia (híbrido en Π simplificado): Emisor común (con R_{E} desacoplada)…",
"d": 6,
"cap": "Frecuencia de corte inferior (método aproximado): y, si son del mismo orden, la aproximación mejor es f_{L}≈√(Σ f_{i}^{2})."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"r_{\\pi}=h_{ie}=\\frac{\\beta\\,V_T}{I_C}=\\beta\\,r_e,\\qquad\ng_m=\\frac{I_C}{V_T},\\qquad r_e=\\frac{V_T}{I_E}\\approx\\frac{26\\ \\text{mV}}{I_E}",
"f_i=\\frac{1}{2\\pi R_iC_i}\\quad\\text{para cada condensador},\\qquad\nf_L\\approx\\max\\{f_i\\}"
],
"alt": "r_{π}=h_{ie}=(βV_{T})/(I_{C})=βr_{e}…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"Z_{M,\\text{entrada}}=\\frac{Z}{1-A_v},\\qquad Z_{M,\\text{salida}}=\\frac{Z}{1-1/A_v}\\approx Z",
"C_{M}=C_{\\mu}\\,(1+|A_v|)\\quad\\text{(a la entrada, con }A_v\\text{ inversora)}"
],
"alt": "Z_{M,entrada}=Z/(1-A_{v}), Z_{M,salida}=Z/(1-1/A_{v})≈ Z",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "text",
"head": "Diapositivas de clase (35)",
"body": "Diapositivas de clase (35) Capturas de las diapositivas de clase de este tema.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"r_{π}=h_{ie}=(βV_{T})/(I_{C})=βr_{e}, g_{m}=(I_{C})/(V_{T}), r_{e}=(V_{T})/(I_{E})≈(26…",
"Modelo del transistor en baja y media frecuencia (híbrido en Π simplificado): Emisor…"
],
"d": 7
}
]
},
{
"id": "t8-7",
"tema": "T8",
"title": "Método paso a paso · Respuesta en frecuencia de…",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Método paso a paso · Respuesta en frecuencia de…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Resuelve primero el punto de trabajo en continua y obtén I_{C}, de donde salen g_{m}, r_{e} y…",
"Calcula la ganancia en la banda plana con todos los condensadores grandes en cortocircuito y…",
"Para f_{L}: uno a uno, calcula la resistencia que ve cada condensador grande y su f_{i}.…",
"Para f_{H}: aplica Miller a C_{μ} con la ganancia de la etapa, suma C_{π} y calcula el corte…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Mezclar condensadores de acoplo y parásitos en el mismo cálculo. Los grandes sólo importan en baja frecuencia y los pequeños sólo en alta. Olvidar el efecto Miller y tomar C_{μ} tal cual. Es el error que más…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Resuelve primero el punto de trabajo en continua y obtén I_{C}, de donde salen g_{m}…",
"Calcula la ganancia en la banda plana con todos los condensadores grandes en…",
"Para f_{L}: uno a uno, calcula la resistencia que ve cada condensador grande y su…"
],
"d": 7
}
]
},
{
"id": "t9-1",
"tema": "T9",
"title": "Modelo en pequeña señal del BJT y del FET en 30…",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Modelo en pequeña señal del BJT y del FET en 30 s",
"sub": "Objetivo: separar continua y alterna, calcular el punto de trabajo, sustituir el transistor por su modelo en pequeña…",
"d": 6,
"cap": "Objetivo: separar continua y alterna, calcular el punto de trabajo, sustituir el transistor por su modelo en pequeña señal y obtener ganancia…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Objetivo: separar continua y alterna, calcular el punto de trabajo, sustituir el transistor…",
"Un amplificador con transistor trabaja en dos planos a la vez .",
"En continua, las resistencias de polarización fijan el punto de trabajo Q (I_{CQ}, V_{CEQ})…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: separar continua y alterna, calcular el punto de trabajo, sustituir el…",
"Un amplificador con transistor trabaja en dos planos a la vez .",
"En continua, las resistencias de polarización fijan el punto de trabajo Q (I_{CQ}…"
],
"d": 7
}
]
},
{
"id": "t9-2",
"tema": "T9",
"title": "Por qué se puede linealizar",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Por qué se puede linealizar",
"sub": "La relación del transistor es exponencial: i_{C}=I_{S}e^{v_{BE}/V_{T}}.",
"d": 6,
"cap": "La relación del transistor es exponencial: i_{C}=I_{S}e^{v_{BE}/V_{T}}."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"i_c=\\left.\\frac{\\partial i_C}{\\partial v_{BE}}\\right|_Q v_{be}=g_m v_{be}\\qquad g_m=\\frac{I_{CQ}}{V_T}"
],
"alt": "i_{c}=.(∂ i_{C})/(∂ v_{BE})|_{Q} v_{be}=g_{m} v_{be}…",
"note": "La relación del transistor es exponencial: i_{C}=I_{S}e^{v_{BE}/V_{T}}.",
"d": 9,
"cap": "No es lineal, así que en principio no se le pueden aplicar las herramientas de circuitos lineales."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"No es lineal, así que en principio no se le pueden aplicar las herramientas de circuitos…",
"El truco es el desarrollo de Taylor alrededor del punto de trabajo.",
"Ahí está todo el tema: la pendiente de la exponencial en Q es la transconductancia, y la…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"i_{c}=.(∂ i_{C})/(∂ v_{BE})|_{Q} v_{be}=g_{m} v_{be} g_{m}=(I_{CQ})/(V_{T})",
"La relación del transistor es exponencial: i_{C}=I_{S}e^{v_{BE}/V_{T}}.",
"No es lineal, así que en principio no se le pueden aplicar las herramientas de…"
],
"d": 7
}
]
},
{
"id": "t9-3",
"tema": "T9",
"title": "El orden de trabajo en un problema",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "El orden de trabajo en un problema",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Continua: apaga la fuente de señal, abre los condensadores y calcula I_{CQ} y V_{CEQ}.…",
"Parámetros: con I_{CQ} calcula g_{m}, r_{π} y r_{o}.",
"Alterna: cortocircuita las fuentes de continua y los condensadores, dibuja el equivalente y…",
"Resuelve A_{v}, Z_{i} y Z_{o} con análisis de nudos o mallas normal."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Si te olvidas de comprobar que el transistor está en activa, todo lo demás sobra: en saturación o corte el modelo en pequeña señal no vale y la ganancia que calcules será ficticia.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Continua: apaga la fuente de señal, abre los condensadores y calcula I_{CQ} y V_{CEQ}.…",
"Parámetros: con I_{CQ} calcula g_{m}, r_{π} y r_{o}.",
"Alterna: cortocircuita las fuentes de continua y los condensadores, dibuja el…"
],
"d": 7
}
]
},
{
"id": "t9-4",
"tema": "T9",
"title": "Polarización: fijar Q y que no se mueva",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Polarización: fijar Q y que no se mueva",
"sub": "Un buen circuito de polarización mantiene Q estable frente a cambios de β y de temperatura.",
"d": 6,
"cap": "Esa es toda la razón de ser de las cuatro resistencias del divisor."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"V_B=V_{CC}\\frac{R_2}{R_1+R_2}\\qquad I_{CQ}\\simeq\\frac{V_B-V_{BE}}{R_E}\\qquad V_{CEQ}=V_{CC}-I_{CQ}(R_C+R_E)"
],
"alt": "V_{B}=V_{CC}(R_{2})/(R_{1}+R_{2})…",
"note": "La aproximación vale si R_{2}≪β R_{E} (el divisor es «rígido» frente a la corriente de base).",
"d": 9,
"cap": "Fíjate en que I_{CQ} no depende de β : ahí está la estabilidad."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"R_{E} grande estabiliza más, pero resta margen de excursión a la salida.",
"Para que la señal no lo note en alterna se pone en paralelo el condensador de desacoplo C_{E}…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"V_{B}=V_{CC}(R_{2})/(R_{1}+R_{2}) I_{CQ}simeq(V_{B}-V_{BE})/(R_{E})…",
"Un buen circuito de polarización mantiene Q estable frente a cambios de β y de…",
"R_{E} grande estabiliza más, pero resta margen de excursión a la salida."
],
"d": 7
}
]
},
{
"id": "t9-5",
"tema": "T9",
"title": "El modelo en π híbrido",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "El modelo en π híbrido",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Entre base y emisor, r_{π}=β/g_{m}=β V_{T}/I_{CQ}.",
"Una fuente de corriente dependiente g_{m}v_{be} de colector a emisor.",
"En paralelo con ella, r_{o}=V_{A}/I_{CQ} (efecto Early); suele despreciarse si r_{o}≫ R_{C}."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Equivalencia con el modelo en T y con h_fe",
"body": "h_{fe}=β y h_{ie}=r_{π}: el modelo en parámetros híbridos de los libros clásicos es el mismo con otro nombre.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"Entre base y emisor, r_{π}=β/g_{m}=β V_{T}/I_{CQ}.",
"Una fuente de corriente dependiente g_{m}v_{be} de colector a emisor.",
"En paralelo con ella, r_{o}=V_{A}/I_{CQ} (efecto Early); suele despreciarse si r_{o}≫…"
],
"d": 7
}
]
},
{
"id": "t9-6",
"tema": "T9",
"title": "Emisor común: la etapa de ganancia",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Emisor común: la etapa de ganancia",
"sub": "Ese resultado, A_{v}≈-R_{C}/R_{E}, es muy útil: la ganancia depende solo de dos resistencias, no de β ni de la…",
"d": 6,
"cap": "Es realimentación negativa en estado puro, el tema siguiente."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"A_v=-g_m(R_C\\parallel R_L)\\qquad Z_i=R_1\\parallel R_2\\parallel r_\\pi\\qquad Z_o\\simeq R_C",
"A_v=-\\frac{g_m(R_C\\parallel R_L)}{1+g_mR_E}\\simeq-\\frac{R_C}{R_E}\\ \\ (g_mR_E\\gg1)"
],
"alt": "A_{v}=-g_{m}(R_{C}∥ R_{L}) Z_{i}=R_{1}∥ R_{2}∥ r_{π}…",
"note": "El signo menos es la inversión de fase de 180°, marca de la casa del emisor común.",
"d": 9,
"cap": "La ganancia puede ser de cientos."
},
{
"t": "end",
"items": [
"A_{v}=-g_{m}(R_{C}∥ R_{L}) Z_{i}=R_{1}∥ R_{2}∥ r_{π} Z_{o}simeq R_{C}",
"Ese resultado, A_{v}≈-R_{C}/R_{E}, es muy útil: la ganancia depende solo de dos…",
"La ganancia puede ser de cientos."
],
"d": 7
}
]
},
{
"id": "t9-7",
"tema": "T9",
"title": "Colector común (seguidor) y base común",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Colector común (seguidor) y base común",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Seguidor de emisor: A_{v}=(g_{m}R_{E})/(1+g_{m}R_{E})lesssim1, Z_{i}=R_{B}∥[r_{π}+(β+1)R_{E}]…",
"Base común: A_{v}=+g_{m}(R_{C}∥ R_{L}) (no invierte), Z_{i}≈1/g_{m} (muy baja, decenas de…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Seguidor de emisor: A_{v}=(g_{m}R_{E})/(1+g_{m}R_{E})lesssim1…",
"Base común: A_{v}=+g_{m}(R_{C}∥ R_{L}) (no invierte), Z_{i}≈1/g_{m} (muy baja, decenas…"
],
"d": 7
}
]
},
{
"id": "t9-8",
"tema": "T9",
"title": "El FET: lo mismo, con otras constantes",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "El FET: lo mismo, con otras constantes",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"g_m=\\frac{\\partial i_D}{\\partial v_{GS}}=k(V_{GS}-V_T)=\\frac{2I_{DQ}}{V_{GS}-V_T}=\\sqrt{2kI_{DQ}}"
],
"alt": "g_{m}=(∂ i_{D})/(∂…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La puerta no consume corriente : Z_{i} la fijan solo las resistencias de polarización, y puede…",
"La g_{m} de un FET es bastante menor que la de un BJT a la misma corriente, así que da menos…",
"Fuente común ↔ emisor común; drenador común ↔ seguidor; puerta común ↔ base común."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "En el BJT g_{m} depende solo de I_{CQ}; en el FET depende además de la geometría del dispositivo a través de k. No se pueden intercambiar las fórmulas.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"g_{m}=(∂ i_{D})/(∂ v_{GS})=k(V_{GS}-V_{T})=(2I_{DQ})/(V_{GS}-V_{T})=√(2kI_{DQ})",
"La puerta no consume corriente : Z_{i} la fijan solo las resistencias de polarización…",
"La g_{m} de un FET es bastante menor que la de un BJT a la misma corriente, así que da…"
],
"d": 7
}
]
},
{
"id": "t10-1",
"tema": "T10",
"title": "Realimentación en 30 s",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Realimentación en 30 s",
"sub": "Objetivo: entender qué mejora y qué empeora la realimentación negativa, manejar la fórmula de la ganancia realimentada…",
"d": 6,
"cap": "Objetivo: entender qué mejora y qué empeora la realimentación negativa, manejar la fórmula de la ganancia realimentada, reconocer las cuatro…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Objetivo: entender qué mejora y qué empeora la realimentación negativa, manejar la fórmula de…",
"Realimentar es devolver a la entrada una parte de la salida .",
"Si se devuelve restando, es realimentación negativa : la ganancia baja, pero casi todo lo…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: entender qué mejora y qué empeora la realimentación negativa, manejar la…",
"Realimentar es devolver a la entrada una parte de la salida .",
"Si se devuelve restando, es realimentación negativa : la ganancia baja, pero casi todo…"
],
"d": 7
}
]
},
{
"id": "t10-2",
"tema": "T10",
"title": "Qué compras y qué pagas",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Qué compras y qué pagas",
"sub": "La realimentación negativa es el mejor negocio de la electrónica analógica: se entrega ganancia, que sobra, a cambio de…",
"d": 6,
"cap": "La realimentación negativa es el mejor negocio de la electrónica analógica: se entrega ganancia, que sobra, a cambio de todo lo que falta."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La realimentación negativa es el mejor negocio de la electrónica analógica: se entrega…",
"El producto ganancia por ancho de banda se mantiene constante: A_{f}· BW_{f}=A· BW.",
"Por eso en la hoja de características de un operacional se da un único número, el GBW, y de…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "El ruido que entra con la señal no se reduce: la realimentación solo corrige lo que genera el propio amplificador dentro del lazo. Es una confusión muy frecuente en las preguntas de teoría.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"La realimentación negativa es el mejor negocio de la electrónica analógica: se entrega…",
"El producto ganancia por ancho de banda se mantiene constante: A_{f}· BW_{f}=A· BW.",
"Por eso en la hoja de características de un operacional se da un único número, el GBW…"
],
"d": 7
}
]
},
{
"id": "t10-3",
"tema": "T10",
"title": "La ecuación del lazo",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "La ecuación del lazo",
"sub": "Si Aβ≫1, entonces A_{f}≈1/β: la ganancia deja de depender del amplificador y pasa a depender solo de la red de…",
"d": 6,
"cap": "Ese es el motivo de que un montaje con operacional sea tan predecible."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\frac{dA_f}{A_f}=\\frac{1}{1+A\\beta}\\cdot\\frac{dA}{A}",
"A_f=\\frac{x_o}{x_i}=\\frac{A}{1+A\\beta}"
],
"alt": "(dA_{f})/(A_{f})=1/(1+Aβ)·dA/A",
"note": "Con el sumador restando, la señal de error es x_{e}=x_{i}-β x_{o} y la salida x_{o}=Ax_{e}.",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "text",
"head": "De dónde sale la desensibilización",
"body": "Derivando A_{f} respecto de A: Un 50 % de variación en A con 1+Aβ=100 se convierte en un 0,5 % en A_{f}.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"(dA_{f})/(A_{f})=1/(1+Aβ)·dA/A",
"Si Aβ≫1, entonces A_{f}≈1/β: la ganancia deja de depender del amplificador y pasa a…",
"Con el sumador restando, la señal de error es x_{e}=x_{i}-β x_{o} y la salida…"
],
"d": 7
}
]
},
{
"id": "t10-4",
"tema": "T10",
"title": "Las cuatro topologías",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Las cuatro topologías",
"sub": "Regla mnemotécnica: se estabiliza lo que se muestrea .",
"d": 6,
"cap": "Si muestreas tensión, la salida se vuelve una fuente de tensión ideal (Z baja); si muestreas corriente, se vuelve fuente de corriente (Z alta)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Se clasifican por qué se muestrea en la salida y cómo se devuelve a la entrada.",
"La regla es sencilla: lo que se muestrea se estabiliza, y la conexión en serie sube la…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Regla mnemotécnica: se estabiliza lo que se muestrea .",
"Se clasifican por qué se muestrea en la salida y cómo se devuelve a la entrada.",
"La regla es sencilla: lo que se muestrea se estabiliza, y la conexión en serie sube la…"
],
"d": 7
}
]
},
{
"id": "t10-5",
"tema": "T10",
"title": "Estabilidad: cuándo se convierte en oscilador",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Estabilidad: cuándo se convierte en oscilador",
"sub": "A y β son complejos y dependen de la frecuencia.",
"d": 6,
"cap": "A y β son complejos y dependen de la frecuencia."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"|A\\beta|=1\\quad\\text{y}\\quad \\angle A\\beta=-180^\\circ"
],
"alt": "|Aβ|=1 y ∠ Aβ=-180^{°}",
"note": "A y β son complejos y dependen de la frecuencia.",
"d": 9,
"cap": "Si a alguna frecuencia Aβ=-1, el denominador se anula y la ganancia se dispara: el circuito oscila sin entrada."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Margen de fase (MF): cuánto le falta a la fase para −180° en la frecuencia donde |Aβ|=1 (0…",
"Margen de ganancia: cuántos dB por debajo de 0 dB está |Aβ| cuando la fase pasa por −180°."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Cuanto más realimentas (β grande, ganancia de cierre baja), más cerca estás de la inestabilidad: el seguidor de tensión, con β = 1, es el montaje más exigente. Por eso algunos operacionales rápidos no son…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"|Aβ|=1 y ∠ Aβ=-180^{°}",
"A y β son complejos y dependen de la frecuencia.",
"Margen de fase (MF): cuánto le falta a la fase para −180° en la frecuencia donde |Aβ|=1…"
],
"d": 7
}
]
},
{
"id": "t10-6",
"tema": "T10",
"title": "Realimentación positiva: no siempre es un error",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Realimentación positiva: no siempre es un error",
"sub": "Si se devuelve sumando , la ganancia se multiplica por 1/(1-Aβ).",
"d": 6,
"cap": "Si se devuelve sumando , la ganancia se multiplica por 1/(1-Aβ)."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El disparador de Schmitt (tema 4): histéresis frente al ruido.",
"Los osciladores del tema 11, donde la condición Aβ=1 es justo lo que se busca.",
"Los multivibradores y el 555."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Si se devuelve sumando , la ganancia se multiplica por 1/(1-Aβ).",
"El disparador de Schmitt (tema 4): histéresis frente al ruido.",
"Los osciladores del tema 11, donde la condición Aβ=1 es justo lo que se busca."
],
"d": 7
}
]
},
{
"id": "t11-1",
"tema": "T11",
"title": "Circuitos osciladores en 30 s",
"link": "tema-11.html",
"scenes": [
{
"t": "title",
"kick": "T11",
"text": "Circuitos osciladores en 30 s",
"sub": "Objetivo: aplicar el criterio de Barkhausen, calcular la frecuencia y la condición de arranque del oscilador de puente…",
"d": 6,
"cap": "Objetivo: aplicar el criterio de Barkhausen, calcular la frecuencia y la condición de arranque del oscilador de puente de Wien, del de desplazamiento…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Objetivo: aplicar el criterio de Barkhausen, calcular la frecuencia y la condición de arranque…",
"Un oscilador es un amplificador con realimentación positiva que genera una señal periódica sin…",
"Arranca con el propio ruido del circuito."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: aplicar el criterio de Barkhausen, calcular la frecuencia y la condición de…",
"Un oscilador es un amplificador con realimentación positiva que genera una señal…",
"Arranca con el propio ruido del circuito."
],
"d": 7
}
]
},
{
"id": "t11-2",
"tema": "T11",
"title": "Cómo arranca algo que no tiene entrada",
"link": "tema-11.html",
"scenes": [
{
"t": "title",
"kick": "T11",
"text": "Cómo arranca algo que no tiene entrada",
"sub": "La pregunta natural es de dónde sale la primera señal.",
"d": 6,
"cap": "La pregunta natural es de dónde sale la primera señal."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La pregunta natural es de dónde sale la primera señal.",
"La respuesta es el ruido : cualquier resistencia genera ruido térmico en todas las frecuencias.",
"El lazo amplifica solo la componente que cumple la condición de fase, y como |Aβ|>1 esa…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"La pregunta natural es de dónde sale la primera señal.",
"La respuesta es el ruido : cualquier resistencia genera ruido térmico en todas las…",
"El lazo amplifica solo la componente que cumple la condición de fase, y como |Aβ|>1 esa…"
],
"d": 7
}
]
},
{
"id": "t11-3",
"tema": "T11",
"title": "Y cómo deja de crecer",
"link": "tema-11.html",
"scenes": [
{
"t": "title",
"kick": "T11",
"text": "Y cómo deja de crecer",
"sub": "Si |Aβ|>1 siempre, la amplitud crecería hasta saturar y la onda saldría recortada.",
"d": 6,
"cap": "Si |Aβ|>1 siempre, la amplitud crecería hasta saturar y la onda saldría recortada."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El clásico del Wien: una lámpara de filamento en la rama de realimentación. Al subir la…",
"La versión moderna: dos diodos en antiparalelo en paralelo con una resistencia, que conducen…",
"Un JFET trabajando como resistencia controlada por tensión, con un detector de pico."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Un oscilador senoidal sin control de amplitud da una onda cuadrada recortada, no una senoide. Si en el laboratorio el Wien sale «con las puntas planas», el problema es ese, no la frecuencia.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Si |Aβ|>1 siempre, la amplitud crecería hasta saturar y la onda saldría recortada.",
"El clásico del Wien: una lámpara de filamento en la rama de realimentación. Al subir la…",
"La versión moderna: dos diodos en antiparalelo en paralelo con una resistencia, que…"
],
"d": 7
}
]
},
{
"id": "t11-4",
"tema": "T11",
"title": "Criterio de Barkhausen en detalle",
"link": "tema-11.html",
"scenes": [
{
"t": "title",
"kick": "T11",
"text": "Criterio de Barkhausen en detalle",
"sub": "La condición de fase selecciona la frecuencia (solo una la cumple); la de módulo decide si la oscilación se mantiene.",
"d": 6,
"cap": "Son dos ecuaciones y se resuelven por separado: primero la fase para sacar f_{0}, luego el módulo para sacar la ganancia necesaria."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"A(j\\omega)\\,\\beta(j\\omega)=1\\quad\\Longleftrightarrow\\quad |A\\beta|=1\\ \\ \\text{y}\\ \\ \\angle A\\beta=0^\\circ\\ (\\text{o }360^\\circ)"
],
"alt": "A(jω)β(jω)=1 Longleftrightarrow |Aβ|=1 y ∠ Aβ=0^{°}…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "end",
"items": [
"A(jω)β(jω)=1 Longleftrightarrow |Aβ|=1 y ∠ Aβ=0^{°} (o360^{°})",
"La condición de fase selecciona la frecuencia (solo una la cumple); la de módulo decide…"
],
"d": 7
}
]
},
{
"id": "t11-5",
"tema": "T11",
"title": "Oscilador de puente de Wien",
"link": "tema-11.html",
"scenes": [
{
"t": "title",
"kick": "T11",
"text": "Oscilador de puente de Wien",
"sub": "Como β=1/3, hace falta A=3 exactamente, que se consigue con un no inversor de R_{f}=2R_{1}.",
"d": 6,
"cap": "Como β=1/3, hace falta A=3 exactamente, que se consigue con un no inversor de R_{f}=2R_{1}."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\beta(j\\omega)=\\frac{1}{3+j\\left(\\omega RC-\\dfrac{1}{\\omega RC}\\right)}",
"\\omega_0=\\frac{1}{RC}\\qquad f_0=\\frac{1}{2\\pi RC}\\qquad \\beta(\\omega_0)=\\frac13"
],
"alt": "β(jω)=1/(3+j(ω RC-1/(ω RC)))",
"note": "Como β=1/3, hace falta A=3 exactamente, que se consigue con un no inversor de R_{f}=2R_{1}.",
"d": 9,
"cap": "Es el oscilador senoidal de audio por excelencia: barato, limpio y fácil de sintonizar con un potenciómetro doble."
},
{
"t": "text",
"head": "Cuidado",
"body": "Con A<3 no arranca; con A bastante mayor que 3 satura. El margen útil es estrecho, de ahí la necesidad del control automático de amplitud.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"β(jω)=1/(3+j(ω RC-1/(ω RC)))",
"Como β=1/3, hace falta A=3 exactamente, que se consigue con un no inversor de…",
"Es el oscilador senoidal de audio por excelencia: barato, limpio y fácil de sintonizar…"
],
"d": 7
}
]
},
{
"id": "t11-6",
"tema": "T11",
"title": "Oscilador de desplazamiento de fase",
"link": "tema-11.html",
"scenes": [
{
"t": "title",
"kick": "T11",
"text": "Oscilador de desplazamiento de fase",
"sub": "Tres células RC iguales aportan 60° cada una para sumar los 180° que faltan tras el amplificador inversor.",
"d": 6,
"cap": "Tres células RC iguales aportan 60° cada una para sumar los 180° que faltan tras el amplificador inversor."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"f_0=\\frac{1}{2\\pi RC\\sqrt6}\\qquad |\\beta|=\\frac{1}{29}\\ \\Rightarrow\\ |A|\\ge29"
],
"alt": "f_{0}=1/(2π RC√6) |β|=1/29 ⇒ |A|≥29",
"note": "Tres células RC iguales aportan 60° cada una para sumar los 180° que faltan tras el amplificador inversor.",
"d": 9,
"cap": "Con dos células no funcionaría: cada RC no puede dar 90°, así que harían falta al menos tres."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Necesita mucha más ganancia que el Wien y su pureza espectral es peor, pero usa solo…",
"Con dos células no funcionaría: cada RC no puede dar 90°, así que harían falta al menos tres."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"f_{0}=1/(2π RC√6) |β|=1/29 ⇒ |A|≥29",
"Tres células RC iguales aportan 60° cada una para sumar los 180° que faltan tras el…",
"Necesita mucha más ganancia que el Wien y su pureza espectral es peor, pero usa solo…"
],
"d": 7
}
]
},
{
"id": "t11-7",
"tema": "T11",
"title": "Osciladores LC: Colpitts y Hartley",
"link": "tema-11.html",
"scenes": [
{
"t": "title",
"kick": "T11",
"text": "Osciladores LC: Colpitts y Hartley",
"sub": "Truco para no confundirlos: Co lpitts lleva Co ndensadores en el divisor.",
"d": 6,
"cap": "Es la pregunta de test más repetida del tema."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Colpitts: divisor capacitivo . f_{0}=1/(2π√(LC_{eq})) con C_{eq}=(C_{1}C_{2})/(C_{1}+C_{2}), y…",
"Hartley: divisor inductivo . L_{eq}=L_{1}+L_{2} y β=L_{2}/L_{1}."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Truco para no confundirlos: Co lpitts lleva Co ndensadores en el divisor.",
"Colpitts: divisor capacitivo . f_{0}=1/(2π√(LC_{eq})) con…",
"Hartley: divisor inductivo . L_{eq}=L_{1}+L_{2} y β=L_{2}/L_{1}."
],
"d": 7
}
]
},
{
"id": "t11-8",
"tema": "T11",
"title": "Oscilador de cristal",
"link": "tema-11.html",
"scenes": [
{
"t": "title",
"kick": "T11",
"text": "Oscilador de cristal",
"sub": "Un cristal de cuarzo es un resonador piezoeléctrico con un factor de calidad altísimo (Q de 10 000 a 1 000 000, frente…",
"d": 6,
"cap": "Un cristal de cuarzo es un resonador piezoeléctrico con un factor de calidad altísimo (Q de 10 000 a 1 000 000, frente a 100 de un LC bueno)."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Serie f_{s}=1/2π√(L_{s}C_{s}): impedancia mínima.",
"Paralelo f_{p}=f_{s}√(1+C_{s}/C_{0}): impedancia máxima. Están separadas menos del 1 %."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un cristal de cuarzo es un resonador piezoeléctrico con un factor de calidad altísimo…",
"Serie f_{s}=1/2π√(L_{s}C_{s}): impedancia mínima.",
"Paralelo f_{p}=f_{s}√(1+C_{s}/C_{0}): impedancia máxima. Están separadas menos del 1 %."
],
"d": 7
}
]
},
{
"id": "t11-9",
"tema": "T11",
"title": "El 555 como astable",
"link": "tema-11.html",
"scenes": [
{
"t": "title",
"kick": "T11",
"text": "El 555 como astable",
"sub": "No es un oscilador senoidal, sino un multivibrador que genera onda cuadrada.",
"d": 6,
"cap": "No es un oscilador senoidal, sino un multivibrador que genera onda cuadrada."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"t_H=0{,}693(R_A+R_B)C\\qquad t_L=0{,}693\\,R_BC",
"f=\\frac{1{,}44}{(R_A+2R_B)C}\\qquad D=\\frac{R_A+R_B}{R_A+2R_B}"
],
"alt": "t_{H}=0,693(R_{A}+R_{B})C t_{L}=0,693R_{B}C",
"note": "No es un oscilador senoidal, sino un multivibrador que genera onda cuadrada.",
"d": 9,
"cap": "En modo monoestable da un único pulso de T=1,1R C al dispararlo."
},
{
"t": "text",
"head": "Cuidado",
"body": "Con esta topología el ciclo de trabajo es siempre mayor del 50 % , porque la carga pasa por más resistencia que la descarga. Para bajar del 50 % hay que añadir un diodo en paralelo con R_{B}.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"t_{H}=0,693(R_{A}+R_{B})C t_{L}=0,693R_{B}C",
"No es un oscilador senoidal, sino un multivibrador que genera onda cuadrada.",
"En modo monoestable da un único pulso de T=1,1R C al dispararlo."
],
"d": 7
}
]
},
{
"id": "t12-1",
"tema": "T12",
"title": "Amplificadores de potencia en 30 s",
"link": "tema-12.html",
"scenes": [
{
"t": "title",
"kick": "T12",
"text": "Amplificadores de potencia en 30 s",
"sub": "Objetivo: clasificar las etapas de salida por su ángulo de conducción, calcular rendimiento y potencia disipada…",
"d": 6,
"cap": "Objetivo: clasificar las etapas de salida por su ángulo de conducción, calcular rendimiento y potencia disipada, entender la distorsión de cruce y…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Objetivo: clasificar las etapas de salida por su ángulo de conducción, calcular rendimiento y…",
"Una etapa de potencia no busca ganancia de tensión, sino entregar corriente a una carga…",
"Clase A: conduce los 360°."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: clasificar las etapas de salida por su ángulo de conducción, calcular…",
"Una etapa de potencia no busca ganancia de tensión, sino entregar corriente a una carga…",
"Clase A: conduce los 360°."
],
"d": 7
}
]
},
{
"id": "t12-2",
"tema": "T12",
"title": "Por qué la clase A es tan mala y aun así se usa",
"link": "tema-12.html",
"scenes": [
{
"t": "title",
"kick": "T12",
"text": "Por qué la clase A es tan mala y aun así se usa",
"sub": "En clase A el transistor está polarizado en el centro de la recta de carga, así que consume I_{CQ} constantemente …",
"d": 6,
"cap": "En clase A el transistor está polarizado en el centro de la recta de carga, así que consume I_{CQ} constantemente , haya señal o no."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"En clase A el transistor está polarizado en el centro de la recta de carga, así que consume…",
"Sin señal, toda esa potencia se convierte en calor: el peor caso de disipación es con la…",
"A cambio, el transistor nunca se corta, así que no hay discontinuidades y la distorsión es…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"En clase A el transistor está polarizado en el centro de la recta de carga, así que…",
"Sin señal, toda esa potencia se convierte en calor: el peor caso de disipación es con…",
"A cambio, el transistor nunca se corta, así que no hay discontinuidades y la distorsión…"
],
"d": 7
}
]
},
{
"id": "t12-3",
"tema": "T12",
"title": "La distorsión de cruce, con números",
"link": "tema-12.html",
"scenes": [
{
"t": "title",
"kick": "T12",
"text": "La distorsión de cruce, con números",
"sub": "En clase B pura, mientras |v_{in}|<0,7 V ninguno de los dos transistores conduce: la salida se queda plana.",
"d": 6,
"cap": "En clase B pura, mientras |v_{in}|<0,7 V ninguno de los dos transistores conduce: la salida se queda plana."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"En clase B pura, mientras |v_{in}|<0,7 V ninguno de los dos transistores conduce: la salida se…",
"Ese escalón se nota muchísimo en señales pequeñas, porque su peso relativo crece al bajar la…",
"La clase AB lo resuelve con una tensión de polarización de unos 1,2 V entre las dos bases (dos…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Los diodos de polarización deben estar térmicamente acoplados a los transistores de potencia. Si no, al calentarse estos baja su V_{BE}, sube la corriente de reposo, se calientan más… y se destruyen. Es la…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"En clase B pura, mientras |v_{in}|<0,7 V ninguno de los dos transistores conduce: la…",
"Ese escalón se nota muchísimo en señales pequeñas, porque su peso relativo crece al…",
"La clase AB lo resuelve con una tensión de polarización de unos 1,2 V entre las dos…"
],
"d": 7
}
]
},
{
"id": "t12-4",
"tema": "T12",
"title": "Clase A: cuentas de rendimiento",
"link": "tema-12.html",
"scenes": [
{
"t": "title",
"kick": "T12",
"text": "Clase A: cuentas de rendimiento",
"sub": "Consecuencia práctica: una etapa clase A de 10 W de salida necesita disipar unos 40 W en silencio .",
"d": 6,
"cap": "Por eso estos amplificadores son grandes, pesados y calientes."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"P_{\\text{fuente}}=V_{CC}I_{CQ}\\qquad P_{o(\\max)}=\\frac{V_{CC}^2}{8R_L}\\qquad \\eta_{\\max}=25\\,\\%"
],
"alt": "P_{fuente}=V_{CC}I_{CQ} P_{o(máx)}=(V_{CC}^{2})/(8R_{L})…",
"note": "El rendimiento del 25 % es el techo teórico , alcanzado solo a plena señal.",
"d": 9,
"cap": "En reposo el rendimiento es 0 y el transistor disipa V_{CC}I_{CQ}/2."
},
{
"t": "end",
"items": [
"P_{fuente}=V_{CC}I_{CQ} P_{o(máx)}=(V_{CC}^{2})/(8R_{L}) η_{máx}=25%",
"Consecuencia práctica: una etapa clase A de 10 W de salida necesita disipar unos 40 W…",
"En reposo el rendimiento es 0 y el transistor disipa V_{CC}I_{CQ}/2."
],
"d": 7
}
]
},
{
"id": "t12-5",
"tema": "T12",
"title": "Clase B push-pull",
"link": "tema-12.html",
"scenes": [
{
"t": "title",
"kick": "T12",
"text": "Clase B push-pull",
"sub": "Con excursión completa (V_{p}=V_{CC}) sale η=π/4=78,5%.",
"d": 6,
"cap": "Con excursión completa (V_{p}=V_{CC}) sale η=π/4=78,5%."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"V_p=\\frac{2V_{CC}}{\\pi}\\approx0{,}64\\,V_{CC}\\qquad P_{D(\\max)}=\\frac{2V_{CC}^2}{\\pi^2R_L}\\approx0{,}2\\frac{V_{CC}^2}{R_L}",
"P_o=\\frac{V_p^2}{2R_L}\\qquad P_{\\text{fuente}}=\\frac{2V_{CC}V_p}{\\pi R_L}\\qquad \\eta=\\frac{\\pi}{4}\\cdot\\frac{V_p}{V_{CC}}"
],
"alt": "V_{p}=(2V_{CC})/π≈0,64V_{CC}…",
"note": "Con excursión completa (V_{p}=V_{CC}) sale η=π/4=78,5%.",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "text",
"head": "¿Cuándo disipa más cada transistor?",
"body": "La potencia disipada por los dos transistores es P_{D}=P_{fuente}-P_{o}.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"V_{p}=(2V_{CC})/π≈0,64V_{CC}…",
"Con excursión completa (V_{p}=V_{CC}) sale η=π/4=78,5%."
],
"d": 7
}
]
},
{
"id": "t12-6",
"tema": "T12",
"title": "Clase AB, C y D",
"link": "tema-12.html",
"scenes": [
{
"t": "title",
"kick": "T12",
"text": "Clase AB, C y D",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"AB: ángulo de conducción algo mayor de 180°. Elimina el cruce a cambio de una pequeña…",
"C: ángulo menor de 180°; la salida es una serie de pulsos que un circuito resonante LC…",
"D: el transistor solo está cortado o saturado, así que idealmente no disipa (v· i=0 en ambos…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"AB: ángulo de conducción algo mayor de 180°. Elimina el cruce a cambio de una pequeña…",
"C: ángulo menor de 180°; la salida es una serie de pulsos que un circuito resonante LC…",
"D: el transistor solo está cortado o saturado, así que idealmente no disipa (v· i=0 en…"
],
"d": 7
}
]
},
{
"id": "t12-7",
"tema": "T12",
"title": "Cálculo térmico del disipador",
"link": "tema-12.html",
"scenes": [
{
"t": "title",
"kick": "T12",
"text": "Cálculo térmico del disipador",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"T_J=T_A+P_D\\left(\\theta_{JC}+\\theta_{CS}+\\theta_{SA}\\right)",
"\\theta_{SA}\\le\\frac{T_{J(\\max)}-T_A}{P_D}-\\theta_{JC}-\\theta_{CS}"
],
"alt": "T_{J}=T_{A}+P_{D}(θ_{JC}+θ_{CS}+θ_{SA})",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"θ_{JC}: unión-cápsula, la da el fabricante (1-2 °C/W en un TO-220 de potencia).",
"θ_{CS}: cápsula-disipador, depende del aislante y la pasta térmica (0,2-1 °C/W).",
"θ_{SA}: disipador-ambiente, la única que eliges tú al comprar el disipador."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Si el resultado sale negativo , no hay disipador posible: hace falta ventilación forzada, otro encapsulado o repartir la potencia entre varios transistores.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"T_{J}=T_{A}+P_{D}(θ_{JC}+θ_{CS}+θ_{SA})",
"θ_{JC}: unión-cápsula, la da el fabricante (1-2 °C/W en un TO-220 de potencia).",
"θ_{CS}: cápsula-disipador, depende del aislante y la pasta térmica (0,2-1 °C/W)."
],
"d": 7
}
]
},
{
"id": "t12-8",
"tema": "T12",
"title": "Protección y casos límite",
"link": "tema-12.html",
"scenes": [
{
"t": "title",
"kick": "T12",
"text": "Protección y casos límite",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Área de operación segura (SOA): la curva del fabricante que limita simultáneamente I_{C}…",
"Limitación de corriente: una resistencia de pocas décimas de ohmio en emisor y un transistor…",
"Resistencias de emisor: además de medir la corriente, igualan el reparto si se ponen…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Área de operación segura (SOA): la curva del fabricante que limita simultáneamente…",
"Limitación de corriente: una resistencia de pocas décimas de ohmio en emisor y un…",
"Resistencias de emisor: además de medir la corriente, igualan el reparto si se ponen…"
],
"d": 7
}
]
}
];
