'use strict';
window.TW_DATA = {
  courses: [
    {id:'js',icon:'JS',title:'JavaScript Fundamentals',category:'PROGRAMACIÓN',description:'Variables, funciones, arrays, DOM y asincronía.',lessons:['Variables y tipos de datos','Condicionales y ciclos','Funciones y scope','Arrays y objetos','DOM y eventos','Fetch y promesas'],xp:120},
    {id:'csharp',icon:'C#',title:'C# & .NET Essentials',category:'PROGRAMACIÓN',description:'POO, colecciones, excepciones y fundamentos de .NET.',lessons:['Sintaxis y tipos','Clases y objetos','Herencia e interfaces','Colecciones y LINQ','Excepciones','Introducción a ASP.NET Core'],xp:140},
    {id:'sql',icon:'DB',title:'SQL & Databases',category:'PROGRAMACIÓN',description:'Consultas, relaciones, joins y diseño de bases de datos.',lessons:['SELECT y filtros','INSERT, UPDATE y DELETE','JOINs','Agrupaciones','Claves e índices','Consultas parametrizadas'],xp:120},
    {id:'websec',icon:'</>',title:'Web Security Basics',category:'CIBERSEGURIDAD',description:'Principios de seguridad para aplicaciones web.',lessons:['Modelo de amenazas','Validación de entradas','XSS y prevención','SQL injection y consultas seguras','Autenticación y sesiones','Control de acceso'],xp:160},
    {id:'crypto',icon:'◇',title:'Cryptography Foundations',category:'CIBERSEGURIDAD',description:'Hashes, cifrado simétrico y conceptos de PKI.',lessons:['Hash vs cifrado','SHA-256','Cifrado simétrico','Cifrado asimétrico','Firmas digitales','Gestión de claves'],xp:150},
    {id:'securedev',icon:'⌘',title:'Secure Development',category:'CIBERSEGURIDAD',description:'Prácticas para construir software seguro desde el diseño.',lessons:['Secure SDLC','Gestión de secretos','Dependencias','Principio de mínimo privilegio','Logging seguro','Revisión de código'],xp:170}
  ],
  exam: [
    {q:'¿Qué palabra declara una variable de alcance de bloque en JavaScript?',o:['var','let','global'],a:1},
    {q:'¿Qué principio recomienda conceder solo los permisos necesarios?',o:['Mínimo privilegio','Disponibilidad máxima','Confianza implícita'],a:0},
    {q:'¿Qué es una consulta SQL parametrizada?',o:['Una consulta guardada en texto plano','Una consulta que separa instrucciones y valores','Una consulta sin WHERE'],a:1},
    {q:'¿Para qué se utiliza una función hash criptográfica?',o:['Para recuperar el texto original','Para comprimir imágenes','Para producir un resumen de longitud fija'],a:2},
    {q:'¿Qué ayuda a mitigar XSS?',o:['Insertar HTML sin filtrar','Codificar la salida según el contexto','Desactivar HTTPS'],a:1}
  ],
  challenges: [
    {id:'caesar',level:'EASY',points:40,title:'Mensaje desplazado',description:'Un mensaje fue cifrado con César desplazando cada letra 3 posiciones hacia adelante. Descifra el texto para recuperar la bandera.',hint:'Para descifrar, desplaza cada letra 3 posiciones hacia atrás.',flag:'TW{SECURE_CODE}',answer:'PB{VHFXUH_FRGH}',explain:'El cifrado César desplaza letras dentro del alfabeto. Retroceder tres posiciones recupera SECURE_CODE.'},
    {id:'encoding',level:'EASY',points:35,title:'Texto codificado',description:'Decodifica esta cadena Base64 para encontrar la bandera: VFd7QkFTRTY0X0xBQn0=',hint:'Base64 es una codificación, no un cifrado.',flag:'TW{BASE64_LAB}',answer:'VFd7QkFTRTY0X0xBQn0=',explain:'La cadena Base64 decodifica a TW{BASE64_LAB}.'},
    {id:'logic',level:'MEDIUM',points:50,title:'Lógica de acceso',description:'Un sistema permite acceso si userIsValid es true Y mfaVerified es true. ¿Qué valor debe tener mfaVerified cuando userIsValid=true?',hint:'Piensa en el operador lógico AND (&&).',flag:'TW{MFA_REQUIRED}',answer:'true',explain:'En una condición AND ambos operandos deben ser true. La autenticación multifactor añade una segunda comprobación.'}
  ],
  resources: [
    {name:'MDN Web Docs',desc:'HTML, CSS, JavaScript y APIs web.',url:'https://developer.mozilla.org/'},
    {name:'Microsoft Learn — C#',desc:'Documentación y rutas oficiales de C# y .NET.',url:'https://learn.microsoft.com/dotnet/csharp/'},
    {name:'OWASP Cheat Sheet Series',desc:'Guías prácticas para desarrollo seguro.',url:'https://cheatsheetseries.owasp.org/'},
    {name:'OWASP Top 10',desc:'Riesgos críticos de seguridad en aplicaciones web.',url:'https://owasp.org/www-project-top-ten/'},
    {name:'PortSwigger Web Security Academy',desc:'Formación gratuita en seguridad web.',url:'https://portswigger.net/web-security'},
    {name:'Git Documentation',desc:'Referencia oficial para control de versiones.',url:'https://git-scm.com/doc'}
  ],
  snippets: {
    JavaScript: "// Manejo seguro de una entrada\nconst form = document.querySelector('#form');\nform.addEventListener('submit', (event) => {\n  event.preventDefault();\n  const value = document.querySelector('#name').value.trim();\n  if (!value) return;\n  document.querySelector('#output').textContent = value;\n});",
    CSharp: "// Consulta parametrizada con ADO.NET\nusing var command = new SqlCommand(\n    \"SELECT Id, Name FROM Users WHERE Email = @email\", connection);\ncommand.Parameters.Add(\"@email\", SqlDbType.NVarChar, 255).Value = email;\nusing var reader = await command.ExecuteReaderAsync();",
    Python: "# Contar elementos de una lista\nitems = ['html', 'css', 'javascript']\nfor index, item in enumerate(items, start=1):\n    print(f'{index}. {item}')",
    SQL: "-- Consulta de ejemplo\nSELECT c.Name, o.Total\nFROM Customers AS c\nINNER JOIN Orders AS o ON o.CustomerId = c.Id\nWHERE o.Total > @minimumTotal;",
    Security: "// Ejemplo: no interpolar entradas en SQL\n// MAL: \"SELECT * FROM Users WHERE Name='\" + input + \"'\"\n// BIEN: usar parámetros preparados\nconst query = 'SELECT id FROM users WHERE name = ?';\ndb.execute(query, [userInput]);"
  }
};
