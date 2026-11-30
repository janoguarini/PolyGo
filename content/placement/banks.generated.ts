// GENERADO por scripts/build-placement-bank.ts (npm run content:placement). No editar a mano.
// Cada pregunta es un ejercicio de una lección publicada del curso (content/placement/select.ts).
import type { PlacementBank } from '../../shared/placement';

export const PLACEMENT_BANKS: Readonly<Record<string, PlacementBank>> = {
  "en-from-es": {
    "courseCode": "en-from-es",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Saludos y presentaciones",
        "units": 12
      },
      {
        "level": "A2",
        "firstUnitTitle": "El pasado de to be",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Experiencias de vida",
        "units": 12
      },
      {
        "level": "B2",
        "firstUnitTitle": "Decir las cosas con matices",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "a1-u02-l04-e05",
            "dimension": "vocabulary",
            "unit": 2,
            "exercise": {
              "id": "placement.a1-u02-l04-e05",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "¿Qué significa «friend»?",
              "payload": {
                "type": "translation_choice",
                "word": "friend",
                "options": [
                  "amigo / amiga",
                  "profesor / profesora",
                  "estudiante",
                  "nombre"
                ]
              },
              "answer": "amigo / amiga",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "a1-u04-l05-e01",
            "dimension": "grammar",
            "unit": 4,
            "exercise": {
              "id": "placement.a1-u04-l05-e01",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "I ___ a brother.",
                "translation": "Tengo un hermano.",
                "options": [
                  "have",
                  "has",
                  "am",
                  "is"
                ]
              },
              "answer": "have",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "a1-u01-l05-e02",
            "dimension": "sentences",
            "unit": 1,
            "exercise": {
              "id": "placement.a1-u01-l05-e02",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "I'm ___, thank you.",
                "translation": "Estoy bien, gracias.",
                "options": [
                  "fine",
                  "name",
                  "please",
                  "sorry"
                ]
              },
              "answer": "fine",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A1",
        "half": 2,
        "items": [
          {
            "sourceId": "a1-u08-l05-e01",
            "dimension": "grammar",
            "unit": 8,
            "exercise": {
              "id": "placement.a1-u08-l05-e01",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ you work?",
                "translation": "¿Trabajas?",
                "options": [
                  "Do",
                  "Does",
                  "Are",
                  "Is"
                ]
              },
              "answer": "Do",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "a1-u10-l05-e04",
            "dimension": "sentences",
            "unit": 10,
            "exercise": {
              "id": "placement.a1-u10-l05-e04",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ left at the bank.",
                "translation": "Dobla a la izquierda en el banco.",
                "options": [
                  "Turn",
                  "Go",
                  "Is",
                  "Take"
                ]
              },
              "answer": "Turn",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "a1-u11-l03-e07",
            "dimension": "structures",
            "unit": 11,
            "exercise": {
              "id": "placement.a1-u11-l03-e07",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "My",
                  "father",
                  "cooks",
                  "dinner"
                ],
                "translation": "Mi padre cocina la cena."
              },
              "answer": "My father cooks dinner.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 1,
        "items": [
          {
            "sourceId": "a2-u02-l04-e01",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.a2-u02-l04-e01",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "We arrived at the hotel and ___ we walked to the park.",
                "translation": "Llegamos al hotel y después caminamos al parque.",
                "options": [
                  "then",
                  "after",
                  "ago",
                  "last"
                ]
              },
              "answer": "then",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "a2-u04-l05-e07",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.a2-u04-l05-e07",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "We",
                  "packed",
                  "our",
                  "suitcases",
                  "and",
                  "left"
                ],
                "translation": "Hicimos las maletas y nos fuimos."
              },
              "answer": "We packed our suitcases and left.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "a2-u05-l03-e04",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.a2-u05-l03-e04",
              "lessonId": null,
              "position": 9,
              "type": "short_answer",
              "skill": "sentence_building",
              "prompt": "Responde en inglés",
              "payload": {
                "type": "short_answer",
                "question": "Are you studying now? (sí)",
                "translation": "¿Estás estudiando ahora?"
              },
              "answer": "Yes, I am.",
              "acceptedAnswers": [
                "Yes.",
                "Yes, I am studying.",
                "Yes, I am studying now."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 30,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 2,
        "items": [
          {
            "sourceId": "a2-u08-l05-e07",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.a2-u08-l05-e07",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "We",
                  "will",
                  "see",
                  "you",
                  "next",
                  "month"
                ],
                "translation": "Nos vemos el mes que viene."
              },
              "answer": "We will see you next month.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "a2-u10-l05-e05",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.a2-u10-l05-e05",
              "lessonId": null,
              "position": 11,
              "type": "short_answer",
              "skill": "sentence_building",
              "prompt": "Responde en inglés",
              "payload": {
                "type": "short_answer",
                "question": "What do you do? (soy enfermera)",
                "translation": "¿A qué te dedicas?"
              },
              "answer": "I am a nurse.",
              "acceptedAnswers": [
                "A nurse.",
                "I work as a nurse."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 30,
              "wordIds": []
            }
          },
          {
            "sourceId": "a2-u11-l05-e01",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.a2-u11-l05-e01",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "It will be ___ tomorrow, with a lot of sun.",
                "translation": "Mañana va a estar soleado.",
                "options": [
                  "sunny",
                  "sun",
                  "rain",
                  "snow"
                ]
              },
              "answer": "sunny",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 1,
        "items": [
          {
            "sourceId": "en.ex.h17dsptrg6phhc",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.en.ex.h17dsptrg6phhc",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "I",
                  "practice",
                  "the",
                  "piano",
                  "every",
                  "day"
                ],
                "translation": "Practico piano todos los días."
              },
              "answer": "I practice the piano every day.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "en.ex.eoyt7jie4cdsuy",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.en.ex.eoyt7jie4cdsuy",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "en.stim.b1-u4-course",
                  "document": "email",
                  "setting": "Kate escribe a una escuela de idiomas.",
                  "from": "Kate Brown",
                  "title": "Summer course",
                  "lines": [
                    "Dear Sir or Madam,",
                    "I would like to apply for the summer English course.",
                    "I am a nurse, and my goal is to work abroad in the future.",
                    "I am free from July until September.",
                    "I look forward to hearing from you.",
                    "Best wishes, Kate Brown"
                  ]
                },
                "question": "¿Por qué quiere Kate hacer el curso?",
                "options": [
                  "Quiere trabajar en el exterior en el futuro",
                  "Quiere ser profesora",
                  "Necesita un trabajo de enfermera",
                  "Va a jubilarse"
                ]
              },
              "answer": "Quiere trabajar en el exterior en el futuro",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "en.ex.j6wmcvrvjl70u3",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.en.ex.j6wmcvrvjl70u3",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Are we ___ to eat in the classroom?",
                "translation": "¿Podemos comer en el aula?",
                "options": [
                  "allowed",
                  "must",
                  "have",
                  "need"
                ]
              },
              "answer": "allowed",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 2,
        "items": [
          {
            "sourceId": "en.ex.h66byp4fd0g78e",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.en.ex.h66byp4fd0g78e",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "This",
                  "is",
                  "the",
                  "app",
                  "that",
                  "I",
                  "use",
                  "every",
                  "day"
                ],
                "translation": "Esta es la app que uso todos los días."
              },
              "answer": "This is the app that I use every day.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "en.ex.6ob4lf3f545x0r",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.en.ex.6ob4lf3f545x0r",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "en.stim.b1-u10-fake",
                  "document": "post",
                  "setting": "Un periodista escribe sobre noticias falsas.",
                  "from": "Ben",
                  "title": "Check before you share",
                  "lines": [
                    "Last week, a lot of people shared an article which said that the city zoo was closing.",
                    "It was fake news. The zoo explained that it was open as usual.",
                    "Before you share a story, check the source.",
                    "Is it a real newspaper? Has the story been on other news sites?"
                  ]
                },
                "question": "¿Qué decía la nota falsa?",
                "options": [
                  "Que el zoológico iba a cerrar",
                  "Que el zoológico era gratis",
                  "Que abrían un zoológico nuevo",
                  "Que había un incendio"
                ]
              },
              "answer": "Que el zoológico iba a cerrar",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "en.ex.ck5yu0ppk6nhcm",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.en.ex.ck5yu0ppk6nhcm",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "I wish I ___ more free time.",
                "translation": "Ojalá tuviera más tiempo libre.",
                "options": [
                  "had",
                  "have",
                  "will have",
                  "having"
                ]
              },
              "answer": "had",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B2",
        "half": 1,
        "items": [
          {
            "sourceId": "en.ex.e5u2d7soyzij7q",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.en.ex.e5u2d7soyzij7q",
              "lessonId": null,
              "position": 19,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "She",
                  "turned",
                  "down",
                  "the",
                  "offer",
                  "because",
                  "of",
                  "the",
                  "hours"
                ],
                "translation": "Rechazó la oferta por los horarios."
              },
              "answer": "She turned down the offer because of the hours.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "en.ex.eri9430tonohik",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.en.ex.eri9430tonohik",
              "lessonId": null,
              "position": 20,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "en.stim.b2-u6-sorry",
                  "document": "message",
                  "setting": "Un mensaje de disculpas entre amigos.",
                  "from": "Sara",
                  "to": "Max",
                  "lines": [
                    "Hi Max, I'm sorry I didn't reply. I wasn't angry with you. My first week at the new job was awful, and I was in a terrible mood.",
                    "Your joke was a bit much, but I know you didn’t mean it. I was being too sensitive.",
                    "I'm really grateful that you called last night. You always know how to cheer me up.",
                    "I promise I won't disappear like that again. I hate letting my friends down. Coffee on Saturday? Sara"
                  ]
                },
                "question": "¿Por qué Sara no contestaba los mensajes?",
                "options": [
                  "Tuvo una primera semana horrible en el trabajo y estaba de muy mal humor",
                  "Estaba enojada con Max",
                  "Había perdido el teléfono",
                  "Estaba de viaje"
                ]
              },
              "answer": "Tuvo una primera semana horrible en el trabajo y estaba de muy mal humor",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "en.ex.soyycix4znv5da",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.en.ex.soyycix4znv5da",
              "lessonId": null,
              "position": 21,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "This phone is twice as expensive ___ that one.",
                "translation": "Este teléfono es el doble de caro que ese.",
                "options": [
                  "as",
                  "than",
                  "like",
                  "that"
                ]
              },
              "answer": "as",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B2",
        "half": 2,
        "items": [
          {
            "sourceId": "en.ex.cin533d51z6zkq",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.en.ex.cin533d51z6zkq",
              "lessonId": null,
              "position": 22,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "She",
                  "suggested",
                  "checking",
                  "the",
                  "official",
                  "website"
                ],
                "translation": "Sugirió consultar la página oficial."
              },
              "answer": "She suggested checking the official website.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "en.ex.7dysi3jw6exnx3",
            "dimension": "context",
            "unit": 11,
            "exercise": {
              "id": "placement.en.ex.7dysi3jw6exnx3",
              "lessonId": null,
              "position": 23,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "en.stim.b2-u11-story",
                  "document": "post",
                  "setting": "El comienzo de un cuento.",
                  "title": "The Lighthouse — Chapter 1",
                  "lines": [
                    "Having missed the last train, Elena set off on foot along the dark coast road.",
                    "Never had she felt so alone. The wind was cold, and the only sound was the sea.",
                    "Walking past the old lighthouse, she noticed a light in the window. It had been empty for twenty years.",
                    "Hardly had she stopped when the door opened, and a voice called her name.",
                    "Little did she know that this night would change her life."
                  ]
                },
                "question": "¿Por qué Elena caminaba sola por la ruta de la costa?",
                "options": [
                  "Porque había perdido el último tren",
                  "Porque quería ver el faro",
                  "Porque le gustaba caminar de noche",
                  "Porque alguien la esperaba"
                ]
              },
              "answer": "Porque había perdido el último tren",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "en.ex.2esnq4q0q5c5ev",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.en.ex.2esnq4q0q5c5ev",
              "lessonId": null,
              "position": 24,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Never ___ she felt so alone.",
                "translation": "Nunca se había sentido tan sola.",
                "options": [
                  "had",
                  "has",
                  "did",
                  "was"
                ]
              },
              "answer": "had",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      }
    ]
  },
  "fr-from-es": {
    "courseCode": "fr-from-es",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Saludos y presentaciones",
        "units": 17
      },
      {
        "level": "A2",
        "firstUnitTitle": "¿Qué hiciste el fin de semana?",
        "units": 13
      },
      {
        "level": "B1",
        "firstUnitTitle": "Experiencias de vida",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "fr.ex.1xpuo9l97ur64c",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.fr.ex.1xpuo9l97ur64c",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "¿Qué significa «tu as»?",
              "payload": {
                "type": "translation_choice",
                "word": "tu as",
                "options": [
                  "tienes",
                  "tengo",
                  "él tiene",
                  "eres"
                ]
              },
              "answer": "tienes",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "fr.ex.8vk7tseibl25iw",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.fr.ex.8vk7tseibl25iw",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Qu'est-ce que c'est? — ___ un téléphone.",
                "translation": "¿Qué es esto? — Es un teléfono.",
                "options": [
                  "C'est",
                  "Ce sont",
                  "Il est",
                  "Elle est"
                ]
              },
              "answer": "C'est",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "fr.ex.sel8mv3f2aicdz",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.fr.ex.sel8mv3f2aicdz",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Une bouteille de ___, s'il vous plaît.",
                "translation": "Una botella de vino, por favor.",
                "options": [
                  "vin",
                  "viande",
                  "pain",
                  "fromage"
                ]
              },
              "answer": "vin",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A1",
        "half": 2,
        "items": [
          {
            "sourceId": "fr.ex.qwuxlt55vuj0u6",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.fr.ex.qwuxlt55vuj0u6",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Tu as ___ de frères?",
                "translation": "¿Cuántos hermanos tienes?",
                "options": [
                  "combien",
                  "comment",
                  "quel",
                  "qui"
                ]
              },
              "answer": "combien",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "fr.ex.uc6tud5zzac3un",
            "dimension": "sentences",
            "unit": 15,
            "exercise": {
              "id": "placement.fr.ex.uc6tud5zzac3un",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Le 21 ___, c'est la Fête de la musique.",
                "translation": "El 21 de junio es la Fiesta de la Música.",
                "options": [
                  "juin",
                  "juillet",
                  "janvier",
                  "mai"
                ]
              },
              "answer": "juin",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "fr.ex.1zjqyp7w92qxc5",
            "dimension": "structures",
            "unit": 16,
            "exercise": {
              "id": "placement.fr.ex.1zjqyp7w92qxc5",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "La",
                  "mer",
                  "est",
                  "belle",
                  "en",
                  "été"
                ],
                "translation": "El mar es lindo en verano."
              },
              "answer": "La mer est belle en été.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 1,
        "items": [
          {
            "sourceId": "fr.ex.vs3xh6ujrj8u1g",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.fr.ex.vs3xh6ujrj8u1g",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Le train est arrivé ___.",
                "translation": "El tren llegó a tiempo.",
                "options": [
                  "à l'heure",
                  "en retard",
                  "demain"
                ]
              },
              "answer": "à l'heure",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "fr.ex.jjq5lun0eqivdo",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.fr.ex.jjq5lun0eqivdo",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "D'habitude",
                  "on",
                  "jouait",
                  "dans",
                  "le",
                  "jardin"
                ],
                "translation": "Normalmente jugábamos en el jardín."
              },
              "answer": "D'habitude on jouait dans le jardin.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "fr.ex.br7artx8q0ge39",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.fr.ex.br7artx8q0ge39",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "fr.stim.a2-u6-invitation",
                  "document": "message",
                  "setting": "Chloé les escribe a sus amigos el jueves.",
                  "from": "Chloé",
                  "to": "Sus amigos",
                  "lines": [
                    "Salut à tous!",
                    "Dans deux jours, ce sera mon anniversaire: je fais une fête chez moi, samedi à huit heures.",
                    "Il y aura de la musique, du fromage et du vin.",
                    "Ça vous dit de venir?",
                    "Mon frère Antoine viendra aussi.",
                    "Bisous, Chloé"
                  ]
                },
                "question": "¿Cuándo es la fiesta de Chloé?",
                "options": [
                  "El sábado a las ocho, dentro de dos días.",
                  "El jueves por la noche.",
                  "Dentro de dos semanas.",
                  "El domingo por la tarde."
                ]
              },
              "answer": "El sábado a las ocho, dentro de dos días.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 2,
        "items": [
          {
            "sourceId": "fr.ex.eoxegqtabdagzy",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.fr.ex.eoxegqtabdagzy",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "J'en",
                  "prends",
                  "deux",
                  "pour",
                  "mon",
                  "frère"
                ],
                "translation": "Me llevo dos para mi hermano."
              },
              "answer": "J'en prends deux pour mon frère.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "fr.ex.gyi648ftxid4y9",
            "dimension": "context",
            "unit": 11,
            "exercise": {
              "id": "placement.fr.ex.gyi648ftxid4y9",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "fr.stim.a2-u11-post",
                  "document": "post",
                  "setting": "Camille cuenta sus fines de semana en una red social.",
                  "from": "Camille",
                  "lines": [
                    "Le samedi, je vais à la plage avec ma copine Julie, qui habite à Nice.",
                    "On y va en bus.",
                    "Le soir, on regarde parfois un film qu'on aime.",
                    "Le dimanche, je me réveille tard et je vais chez mes parents.",
                    "J'y vais à vélo: ils n'habitent pas loin."
                  ]
                },
                "question": "¿Dónde vive Julie?",
                "options": [
                  "En Niza.",
                  "En Lyon.",
                  "Con Camille.",
                  "Cerca de los padres de Camille."
                ]
              },
              "answer": "En Niza.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "fr.ex.8e5tybppntceug",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.fr.ex.8e5tybppntceug",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Hugo ___ qu'il est malade.",
                "translation": "Hugo dice que está enfermo.",
                "options": [
                  "dit",
                  "dis",
                  "disent"
                ]
              },
              "answer": "dit",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 1,
        "items": [
          {
            "sourceId": "fr.ex.yi65n6lw59nd8a",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.fr.ex.yi65n6lw59nd8a",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Je",
                  "continue",
                  "à",
                  "peindre",
                  "le",
                  "dimanche"
                ],
                "translation": "Sigo pintando los domingos."
              },
              "answer": "Je continue à peindre le dimanche.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "fr.ex.k0nxw1bnx2gyk8",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.fr.ex.k0nxw1bnx2gyk8",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "fr.stim.b1-u6-cinq-choses",
                  "document": "post",
                  "setting": "Una bloguera de viajes da consejos para visitar Francia.",
                  "title": "Cinq choses à ne pas faire en France",
                  "lines": [
                    "N'entre pas dans un magasin sans dire bonjour: pour les Français, c'est très impoli.",
                    "Ne fais pas la bise à ton patron le premier jour: dis bonjour, c'est plus poli.",
                    "Au restaurant, ne pars pas après le dessert: prends un café et parle avec tes amis.",
                    "Le dimanche, beaucoup de magasins sont fermés: fais tes courses le samedi.",
                    "Le lundi, beaucoup de musées sont fermés: regarde en ligne avant d'y aller."
                  ]
                },
                "question": "Según la publicación, ¿qué no debes hacer al entrar a una tienda?",
                "options": [
                  "Entrar sin decir bonjour.",
                  "Hablar en inglés.",
                  "Pagar con tarjeta.",
                  "Entrar con una maleta."
                ]
              },
              "answer": "Entrar sin decir bonjour.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "fr.ex.fes9v3ia0tclek",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.fr.ex.fes9v3ia0tclek",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Il faut que tu ___ une lettre en anglais.",
                "translation": "Es necesario que escribas una carta en inglés.",
                "options": [
                  "écrives",
                  "écris",
                  "écrire"
                ]
              },
              "answer": "écrives",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 2,
        "items": [
          {
            "sourceId": "fr.ex.4dkjjn90tmsc91",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.fr.ex.4dkjjn90tmsc91",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Je",
                  "le",
                  "lui",
                  "envoie",
                  "demain"
                ],
                "translation": "Se lo mando mañana."
              },
              "answer": "Je le lui envoie demain.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "fr.ex.t8prcjnuv8hb46",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.fr.ex.t8prcjnuv8hb46",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "fr.stim.b1-u10-titres",
                  "document": "notice",
                  "setting": "Los titulares de la mañana en una app de noticias.",
                  "title": "Les informations du jour",
                  "lines": [
                    "Bretagne: une tempête arrive sur la côte cette nuit",
                    "Lyon: incendie dans une usine, personne n'est blessé",
                    "Le gouvernement annonce des trains moins chers",
                    "Foot: Marseille gagne à Paris",
                    "Météo: il fera très chaud demain à Nice"
                  ]
                },
                "question": "¿Qué tiempo hará mañana en Niza?",
                "options": [
                  "Va a hacer mucho calor.",
                  "Va a llover.",
                  "Va a haber una tormenta.",
                  "Va a hacer frío."
                ]
              },
              "answer": "Va a hacer mucho calor.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "fr.ex.kmpw888c43f9o9",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.fr.ex.kmpw888c43f9o9",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Tu m'as ___: maintenant, je suis d'accord avec toi.",
                "translation": "Me convenciste: ahora estoy de acuerdo contigo.",
                "options": [
                  "convaincu",
                  "convaincre",
                  "discuter"
                ]
              },
              "answer": "convaincu",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      }
    ]
  },
  "it-from-es": {
    "courseCode": "it-from-es",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Saludos y presentaciones",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "¿Qué hiciste el fin de semana?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Experiencias de vida",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "it-a1-u03-l05-e01",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.it-a1-u03-l05-e01",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "¿Qué significa «hai»?",
              "payload": {
                "type": "translation_choice",
                "word": "hai",
                "options": [
                  "tienes",
                  "tengo",
                  "tiene",
                  "eres"
                ]
              },
              "answer": "tienes",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "it-a1-u05-l05-e02",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.it-a1-u05-l05-e02",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "La penna è ___.",
                "translation": "El bolígrafo es rojo.",
                "options": [
                  "rossa",
                  "rosso",
                  "rossi",
                  "rosse"
                ]
              },
              "answer": "rossa",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "it-a1-u07-l01-e05",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.it-a1-u07-l01-e05",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Un ___, per favore.",
                "translation": "Un té, por favor.",
                "options": [
                  "tè",
                  "latte",
                  "caffè",
                  "cornetto"
                ]
              },
              "answer": "tè",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A1",
        "half": 2,
        "items": [
          {
            "sourceId": "it-a1-u11-l05-e05",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.it-a1-u11-l05-e05",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Oggi non ___, domani sì.",
                "translation": "Hoy no puedo, mañana sí.",
                "options": [
                  "posso",
                  "puoi",
                  "voglio",
                  "piace"
                ]
              },
              "answer": "posso",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "it.ex.xjh82wqnz3ndqb",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.it.ex.xjh82wqnz3ndqb",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Mio fratello è ___ in un negozio.",
                "translation": "Mi hermano es vendedor en una tienda.",
                "options": [
                  "commesso",
                  "cuoco",
                  "medico",
                  "insegnante"
                ]
              },
              "answer": "commesso",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "it.ex.6cqjf0y53fn9xc",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.it.ex.6cqjf0y53fn9xc",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Il",
                  "primo",
                  "maggio",
                  "è",
                  "festa"
                ],
                "translation": "El 1 de mayo es feriado."
              },
              "answer": "Il primo maggio è festa.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 1,
        "items": [
          {
            "sourceId": "it.ex.sveypxnn7ir8y5",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.it.ex.sveypxnn7ir8y5",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Sono ___ sul treno a Milano.",
                "translation": "Subí al tren en Milán.",
                "options": [
                  "salito",
                  "uscito",
                  "sceso",
                  "partito"
                ]
              },
              "answer": "salito",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "it.ex.69bov1x6mub12b",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.it.ex.69bov1x6mub12b",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Da",
                  "bambino",
                  "giocavo",
                  "sempre",
                  "in",
                  "piazza"
                ],
                "translation": "De chico jugaba siempre en la plaza."
              },
              "answer": "Da bambino giocavo sempre in piazza.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "it.ex.18jvaxu2pqf2gk",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.it.ex.18jvaxu2pqf2gk",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "it.stim.a2-u5-imbarazzo",
                  "document": "post",
                  "setting": "Giorgio cuenta en sus redes un momento incómodo.",
                  "from": "Giorgio",
                  "title": "Che figura!",
                  "lines": [
                    "Ieri mattina pioveva e io ero in ritardo.",
                    "Mentre correvo verso l’ufficio, sono caduto davanti a tutti i colleghi!",
                    "Ero così imbarazzato… Ma un collega mi ha aiutato e poi abbiamo riso insieme."
                  ]
                },
                "question": "¿Qué le pasó a Giorgio?",
                "options": [
                  "Se cayó delante de sus compañeros de trabajo",
                  "Llegó tarde y lo regañaron",
                  "Perdió la billetera",
                  "Se mojó con la lluvia"
                ]
              },
              "answer": "Se cayó delante de sus compañeros de trabajo",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 2,
        "items": [
          {
            "sourceId": "it.ex.psijxw5urpkk09",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.it.ex.psijxw5urpkk09",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Bevi",
                  "molta",
                  "acqua",
                  "e",
                  "riposati"
                ],
                "translation": "Toma mucha agua y descansa."
              },
              "answer": "Bevi molta acqua e riposati.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "it.ex.xkxdxam5alfjrb",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.it.ex.xkxdxam5alfjrb",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "it.stim.a2-u10-chat",
                  "document": "message",
                  "setting": "El grupo de la familia, el día del cumpleaños de la abuela.",
                  "title": "Famiglia ❤️",
                  "lines": [
                    "Mamma: Avete scritto alla nonna per il suo compleanno?",
                    "Paolo: Sì, le ho mandato un messaggio stamattina.",
                    "Anna: Io la chiamo stasera, con una videochiamata!",
                    "Mamma: Bravi! E al nonno? Gli scrivete anche voi?"
                  ]
                },
                "question": "¿Qué hizo Paolo para el cumpleaños de la abuela?",
                "options": [
                  "Le mandó un mensaje a la mañana",
                  "La llamó por teléfono",
                  "Le hizo una videollamada",
                  "Todavía nada"
                ]
              },
              "answer": "Le mandó un mensaje a la mañana",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "it.ex.cl0u5sg0be518e",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.it.ex.cl0u5sg0be518e",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Vai in palestra? — Sì, ___ vado ogni giorno.",
                "translation": "¿Vas al gimnasio? — Sí, voy todos los días.",
                "options": [
                  "ci",
                  "ne",
                  "lo",
                  "mi"
                ]
              },
              "answer": "ci",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 1,
        "items": [
          {
            "sourceId": "it.ex.h6owmqbbrmmpbl",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.it.ex.h6owmqbbrmmpbl",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "In",
                  "palestra",
                  "mi",
                  "annoio",
                  "troppo"
                ],
                "translation": "En el gimnasio me aburro demasiado."
              },
              "answer": "In palestra mi annoio troppo.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "it.ex.nu41b7j4xh3bjw",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.it.ex.nu41b7j4xh3bjw",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "it.stim.b1-u4-sogni",
                  "document": "post",
                  "setting": "Giorgia, una chica de Bologna, publica sus planes para los próximos años.",
                  "title": "Tra cinque anni…",
                  "from": "Giorgia",
                  "lines": [
                    "Oggi ho venticinque anni e ho tanti progetti.",
                    "Il mio obiettivo più grande è aprire un piccolo ristorante a Bologna.",
                    "Prima farò un corso di cucina e lavorerò come cuoca in una trattoria.",
                    "Spero di imparare tanto e di conoscere persone nuove.",
                    "In futuro mi piacerebbe anche scrivere un libro di ricette.",
                    "Un giorno, chissà, sarà il ristorante più famoso della città!"
                  ]
                },
                "question": "¿Qué le gustaría hacer en el futuro a Giorgia, además del restaurante?",
                "options": [
                  "Escribir un libro de recetas",
                  "Abrir una escuela de cocina",
                  "Mudarse a otra ciudad",
                  "Trabajar en un hotel"
                ]
              },
              "answer": "Escribir un libro de recetas",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "it.ex.nozc8j2juico5b",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.it.ex.nozc8j2juico5b",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ signora, Le scrivo per candidarmi.",
                "translation": "Estimada señora: le escribo para postularme.",
                "options": [
                  "Gentile",
                  "Cara",
                  "Ciao",
                  "Cordiali"
                ]
              },
              "answer": "Gentile",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 2,
        "items": [
          {
            "sourceId": "it.ex.86s4p4fp4xslug",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.it.ex.86s4p4fp4xslug",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Questa",
                  "è",
                  "la",
                  "persona",
                  "con",
                  "cui",
                  "parlo",
                  "ogni",
                  "giorno"
                ],
                "translation": "Esta es la persona con la que hablo todos los días."
              },
              "answer": "Questa è la persona con cui parlo ogni giorno.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "it.ex.gjmz2xoxckb36j",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.it.ex.gjmz2xoxckb36j",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "it.stim.b1-u10-titoli",
                  "document": "notice",
                  "setting": "La portada de un diario en línea muestra los titulares del día.",
                  "title": "I titoli di oggi",
                  "lines": [
                    "Alluvione in Romagna: il governo annuncia aiuti per le famiglie.",
                    "Milano: da lunedì i biglietti dell’autobus costano di più.",
                    "Calcio: il Napoli vince a Torino e resta primo.",
                    "Meteo: secondo gli esperti, nel fine settimana arriva il caldo.",
                    "Cultura: a Venezia apre una mostra su Tiziano."
                  ]
                },
                "question": "¿Qué cambia en Milán desde el lunes?",
                "options": [
                  "Los boletos del autobús cuestan más",
                  "Los autobuses son gratis",
                  "Abre una exposición nueva",
                  "Hay aguaceros todo el fin de semana"
                ]
              },
              "answer": "Los boletos del autobús cuestan más",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "it.ex.s7qabwciaiuwq4",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.it.ex.s7qabwciaiuwq4",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Non mi fido ___ lui.",
                "translation": "No confío en él.",
                "options": [
                  "di",
                  "in",
                  "a",
                  "con"
                ]
              },
              "answer": "di",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      }
    ]
  },
  "pt-from-es": {
    "courseCode": "pt-from-es",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Saludos y presentaciones",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "¿Qué hiciste el fin de semana?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Experiencias de vida",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "pt-a1-u03-l05-e01",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.pt-a1-u03-l05-e01",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "¿Qué significa «anos»?",
              "payload": {
                "type": "translation_choice",
                "word": "anos",
                "options": [
                  "años",
                  "tengo",
                  "veinte",
                  "nueve"
                ]
              },
              "answer": "años",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "pt-a1-u05-l05-e01",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.pt-a1-u05-l05-e01",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "A caneta é ___.",
                "translation": "El bolígrafo es rojo.",
                "options": [
                  "vermelha",
                  "vermelho",
                  "vermelhos",
                  "vermelhas"
                ]
              },
              "answer": "vermelha",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "pt-a1-u08-l05-e05",
            "dimension": "sentences",
            "unit": 8,
            "exercise": {
              "id": "placement.pt-a1-u08-l05-e05",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Almoço e ___ trabalho.",
                "translation": "Almuerzo y después trabajo.",
                "options": [
                  "depois",
                  "sempre",
                  "também",
                  "muito"
                ]
              },
              "answer": "depois",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A1",
        "half": 2,
        "items": [
          {
            "sourceId": "pt-a1-u11-l05-e05",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.pt-a1-u11-l05-e05",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Hoje eu não ___, amanhã sim.",
                "translation": "Hoy no puedo, mañana sí.",
                "options": [
                  "posso",
                  "pode",
                  "quero",
                  "gosto"
                ]
              },
              "answer": "posso",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "pt.ex.woe8zm0tdjgoaj",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.pt.ex.woe8zm0tdjgoaj",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ela trabalha em um ___ no centro.",
                "translation": "Ella trabaja en una oficina en el centro.",
                "options": [
                  "escritório",
                  "cozinha",
                  "garçom",
                  "motorista"
                ]
              },
              "answer": "escritório",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "pt.ex.go8etag2opf085",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.pt.ex.go8etag2opf085",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Em",
                  "dezembro",
                  "faz",
                  "muito",
                  "calor",
                  "no",
                  "Brasil"
                ],
                "translation": "En diciembre hace mucho calor en Brasil."
              },
              "answer": "Em dezembro faz muito calor no Brasil.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 1,
        "items": [
          {
            "sourceId": "pt.ex.c7zrc96c5da28j",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.pt.ex.c7zrc96c5da28j",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "A ___ foi longa, mas legal.",
                "translation": "El viaje fue largo, pero lindo.",
                "options": [
                  "viagem",
                  "férias",
                  "foi",
                  "fui"
                ]
              },
              "answer": "viagem",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "pt.ex.bm2iwnjbuzz3x7",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.pt.ex.bm2iwnjbuzz3x7",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "O",
                  "meu",
                  "avô",
                  "morava",
                  "numa",
                  "fazenda"
                ],
                "translation": "Mi abuelo vivía en el campo."
              },
              "answer": "O meu avô morava numa fazenda.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "pt.ex.c8zxcf5h99tyvl",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.pt.ex.c8zxcf5h99tyvl",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "pt.stim.a2-u5-praia",
                  "document": "post",
                  "setting": "Una chica cuenta algo que le pasó en la playa.",
                  "from": "Júlia",
                  "title": "Que dia!",
                  "lines": [
                    "Vocês não vão acreditar no que aconteceu ontem!",
                    "Primeiro, a gente estava tomando sol na praia de Copacabana.",
                    "De repente, um cachorro pegou a minha sandália e saiu correndo.",
                    "Enquanto todo mundo ria, eu corria atrás dele. No final, o dono devolveu a sandália."
                  ]
                },
                "question": "¿Qué estaban haciendo en la playa?",
                "options": [
                  "Estaban tomando sol",
                  "Estaban jugando al fútbol",
                  "Estaban nadando",
                  "Estaban comiendo"
                ]
              },
              "answer": "Estaban tomando sol",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 2,
        "items": [
          {
            "sourceId": "pt.ex.ipsnxhiafz3qbe",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.pt.ex.ipsnxhiafz3qbe",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Já",
                  "marquei",
                  "uma",
                  "consulta",
                  "para",
                  "amanhã"
                ],
                "translation": "Ya pedí cita para mañana."
              },
              "answer": "Já marquei uma consulta para amanhã.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "pt.ex.k359bgkgrk31h0",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.pt.ex.k359bgkgrk31h0",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "pt.stim.a2-u10-app",
                  "document": "notice",
                  "setting": "Las instrucciones para usar la app de una biblioteca.",
                  "title": "Aplicativo da biblioteca",
                  "lines": [
                    "Baixe o aplicativo da Biblioteca Municipal.",
                    "Crie uma conta com o seu e-mail e escolha uma senha.",
                    "Não compartilhe a sua senha com ninguém.",
                    "Para apagar a sua conta, fale com a biblioteca."
                  ]
                },
                "question": "¿Qué hay que hacer primero?",
                "options": [
                  "Descargar la aplicación de la biblioteca",
                  "Ir a la biblioteca",
                  "Mandar un correo",
                  "Borrar la cuenta"
                ]
              },
              "answer": "Descargar la aplicación de la biblioteca",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "pt.ex.7w5xi177mojtn3",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.pt.ex.7w5xi177mojtn3",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ela ___ sente cansada hoje.",
                "translation": "Ella se siente cansada hoy.",
                "options": [
                  "se",
                  "me",
                  "te",
                  "nos"
                ]
              },
              "answer": "se",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 1,
        "items": [
          {
            "sourceId": "pt.ex.47ntneencuuo4s",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.pt.ex.47ntneencuuo4s",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "O",
                  "meu",
                  "passatempo",
                  "favorito",
                  "é",
                  "desenhar"
                ],
                "translation": "Mi pasatiempo favorito es dibujar."
              },
              "answer": "O meu passatempo favorito é desenhar.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "pt.ex.f8cjlqscuibp6a",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.pt.ex.f8cjlqscuibp6a",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "pt.stim.b1-u4-daqui",
                  "document": "post",
                  "setting": "Gabi publica en una red social cómo imagina su vida dentro de cinco años.",
                  "title": "Daqui a cinco anos…",
                  "lines": [
                    "Daqui a cinco anos, eu terei trinta anos.",
                    "Acho que vou morar em Florianópolis, perto da praia.",
                    "Trabalharei em casa, com o meu computador, e poderei viajar muito.",
                    "Quando eu tiver dinheiro, vou visitar a Chapada Diamantina.",
                    "E quando eu visitar vocês, trarei um presente para cada um!",
                    "Algum dia, quero ter uma casa com varanda e um cachorro.",
                    "E vocês? O que vocês vão fazer daqui a cinco anos?"
                  ]
                },
                "question": "¿Qué hará Gabi cuando tenga dinero?",
                "options": [
                  "Visitar la Chapada Diamantina",
                  "Comprar un auto",
                  "Mudarse a Belém",
                  "Dejar de trabajar"
                ]
              },
              "answer": "Visitar la Chapada Diamantina",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "pt.ex.w6648duabwn9h8",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.pt.ex.w6648duabwn9h8",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "É importante que você ___ a carta antes do prazo.",
                "translation": "Es importante que mandes la carta antes del plazo.",
                "options": [
                  "mande",
                  "manda",
                  "mandar",
                  "mandou"
                ]
              },
              "answer": "mande",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 2,
        "items": [
          {
            "sourceId": "pt.ex.qoz52a80adss69",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.pt.ex.qoz52a80adss69",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Procuro",
                  "um",
                  "aparelho",
                  "que",
                  "tenha",
                  "uma",
                  "bateria",
                  "boa"
                ],
                "translation": "Busco un aparato que tenga una buena batería."
              },
              "answer": "Procuro um aparelho que tenha uma bateria boa.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "pt.ex.0bydpx9emgrhtb",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.pt.ex.0bydpx9emgrhtb",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "pt.stim.b1-u10-manchetes",
                  "document": "post",
                  "setting": "Los titulares del día en un sitio de noticias.",
                  "title": "As manchetes do dia",
                  "lines": [
                    "Recife: tempestade deixa cinquenta famílias fora de casa.",
                    "Manaus: incêndio destrói loja no centro de madrugada; ninguém ficou ferido.",
                    "Governo anuncia bolsas para mil estudantes de escolas públicas.",
                    "Futebol: o Bahia ganha do Grêmio por 2 a 1 em Salvador.",
                    "A Festa Junina de Campina Grande começa nesta sexta-feira.",
                    "Previsão do tempo: sol em São Paulo e chuva no Sul."
                  ]
                },
                "question": "¿Por qué hay cincuenta familias fuera de su casa en Recife?",
                "options": [
                  "Por una tormenta",
                  "Por un incendio",
                  "Por un partido de fútbol",
                  "Por una fiesta"
                ]
              },
              "answer": "Por una tormenta",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "pt.ex.vh8k5mxhkv2l6g",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.pt.ex.vh8k5mxhkv2l6g",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Se eu ___ você, eu conversaria com ele.",
                "translation": "Si yo fuera tú, hablaría con él.",
                "options": [
                  "fosse",
                  "for",
                  "fui"
                ]
              },
              "answer": "fosse",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      }
    ]
  },
  "zh-from-es": {
    "courseCode": "zh-from-es",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Tonos y saludos",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "¿Qué hiciste el fin de semana?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Experiencias de vida",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "zh-a1-u03-l04-e02",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.zh-a1-u03-l04-e02",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "¿Qué significa «多大»?",
              "payload": {
                "type": "translation_choice",
                "word": "多大",
                "options": [
                  "¿qué edad?",
                  "¿cuál?",
                  "¿cuántos?",
                  "este año"
                ]
              },
              "answer": "¿qué edad?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "zh-a1-u05-l05-e04",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.zh-a1-u05-l05-e04",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "这是___的电脑？",
                "translation": "¿De quién es esta computadora?",
                "options": [
                  "谁",
                  "什么",
                  "哪",
                  "吗"
                ]
              },
              "answer": "谁",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "zh-a1-u07-l05-e05",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.zh-a1-u07-l05-e05",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "这个苹果很___。",
                "translation": "Esta manzana es muy rica.",
                "options": [
                  "好吃",
                  "饿",
                  "想",
                  "要"
                ]
              },
              "answer": "好吃",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A1",
        "half": 2,
        "items": [
          {
            "sourceId": "zh-a1-u11-l05-e07",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zh-a1-u11-l05-e07",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "她___漂亮。",
                "translation": "Ella es muy linda.",
                "options": [
                  "很",
                  "是",
                  "在",
                  "有"
                ]
              },
              "answer": "很",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "zh.ex.vln8kc7dvx2g0f",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.zh.ex.vln8kc7dvx2g0f",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "她是我的___，我们都是大学生。",
                "translation": "Ella es mi compañera de clase; las dos somos universitarias.",
                "options": [
                  "同学",
                  "医生",
                  "司机",
                  "公司"
                ]
              },
              "answer": "同学",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "zh.ex.vc3gvrtro133uv",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.zh.ex.vc3gvrtro133uv",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "我",
                  "的",
                  "生日",
                  "是",
                  "五月",
                  "八号"
                ],
                "translation": "Mi cumpleaños es el 8 de mayo."
              },
              "answer": "我的生日是五月八号。",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 1,
        "items": [
          {
            "sourceId": "zh.ex.z28tqjia9k1c8t",
            "dimension": "sentences",
            "unit": 3,
            "exercise": {
              "id": "placement.zh.ex.z28tqjia9k1c8t",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "我不能吃___的。",
                "translation": "No puedo comer cosas picantes.",
                "options": [
                  "辣",
                  "菜单",
                  "碗",
                  "请"
                ]
              },
              "answer": "辣",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "zh.ex.l74gfzwmmkhhkd",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.zh.ex.l74gfzwmmkhhkd",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "我",
                  "晚上",
                  "给",
                  "你",
                  "打电话"
                ],
                "translation": "Por la noche te llamo."
              },
              "answer": "我晚上给你打电话。",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "zh.ex.c5nj6uvm9z2vll",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.zh.ex.c5nj6uvm9z2vll",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zh.stim.a2-u5-qingjia",
                  "document": "message",
                  "setting": "Anna le escribe a su profesor.",
                  "from": "安娜",
                  "to": "陈老师",
                  "lines": [
                    "陈老师，您好！",
                    "我生病了，发烧，今天不能来学校。",
                    "对不起！"
                  ]
                },
                "question": "¿Por qué Anna no va a la escuela?",
                "options": [
                  "Se enfermó y tiene fiebre",
                  "Le duele la panza",
                  "Tiene que trabajar",
                  "Se quedó dormida"
                ]
              },
              "answer": "Se enfermó y tiene fiebre",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 2,
        "items": [
          {
            "sourceId": "zh.ex.6255e05kznk1fm",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.zh.ex.6255e05kznk1fm",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "我",
                  "把",
                  "照片",
                  "发",
                  "给",
                  "你",
                  "了"
                ],
                "translation": "Te mandé las fotos."
              },
              "answer": "我把照片发给你了。",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "zh.ex.p2noz7smoeomh6",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.zh.ex.p2noz7smoeomh6",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zh.stim.a2-u10-jiehun",
                  "document": "post",
                  "setting": "Wang Ming cuenta una noticia de su familia.",
                  "from": "王明",
                  "lines": [
                    "我姐姐下个月结婚！",
                    "她的男朋友是我们的邻居。",
                    "他们是小的时候认识的。",
                    "我们都很高兴！"
                  ]
                },
                "question": "¿Quién se casa el mes que viene?",
                "options": [
                  "La hermana mayor de Wang Ming",
                  "Wang Ming",
                  "La vecina de Wang Ming",
                  "El hermano de Wang Ming"
                ]
              },
              "answer": "La hermana mayor de Wang Ming",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zh.ex.ljcw9so9zeenhk",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zh.ex.ljcw9so9zeenhk",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "先写作业，___玩游戏。",
                "translation": "Primero haz la tarea y después juega.",
                "options": [
                  "再",
                  "先",
                  "也",
                  "都"
                ]
              },
              "answer": "再",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 1,
        "items": [
          {
            "sourceId": "zh.ex.r2qqwgpdzgrcq1",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.zh.ex.r2qqwgpdzgrcq1",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "奶奶",
                  "每天",
                  "晚上",
                  "都",
                  "跳",
                  "广场舞"
                ],
                "translation": "La abuela baila en la plaza todas las noches."
              },
              "answer": "奶奶每天晚上都跳广场舞。",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "zh.ex.fwvzsimdkp3ymv",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.zh.ex.fwvzsimdkp3ymv",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zh.stim.b1-u4-xinnian",
                  "document": "post",
                  "setting": "Mark publica sus propósitos para el año nuevo.",
                  "title": "新年计划",
                  "from": "马克",
                  "lines": [
                    "新的一年开始了！这是我的计划：",
                    "我要每天锻炼半个小时。",
                    "为了去中国留学，我要努力学中文。",
                    "我要多看书，不想天天看手机了。",
                    "我还要存钱，年底去云南旅游。",
                    "我希望我的计划都能成功！"
                  ]
                },
                "question": "¿Para qué quiere estudiar mucho chino Mark?",
                "options": [
                  "Para ir a estudiar a China",
                  "Para trabajar en una cafetería",
                  "Para mudarse a Shenzhen",
                  "Para leer el diario"
                ]
              },
              "answer": "Para ir a estudiar a China",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zh.ex.ztszgq9543lf87",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.zh.ex.ztszgq9543lf87",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___的张经理：您好！",
                "translation": "Estimada gerente Zhang: ¡Buenos días!",
                "options": [
                  "尊敬",
                  "关于",
                  "联系",
                  "客户"
                ]
              },
              "answer": "尊敬",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 2,
        "items": [
          {
            "sourceId": "zh.ex.ut3g65qcrjz1lj",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.zh.ex.ut3g65qcrjz1lj",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "手机",
                  "的",
                  "电池",
                  "没",
                  "电",
                  "了"
                ],
                "translation": "El celular se quedó sin batería."
              },
              "answer": "手机的电池没电了。",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "zh.ex.mso3ay1rz6wtco",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.zh.ex.mso3ay1rz6wtco",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zh.stim.b1-u10-kaihui",
                  "document": "message",
                  "setting": "Lin Xiaoyu les resume a sus compañeros lo que dijo el profesor en la reunión.",
                  "from": "林小雨",
                  "lines": [
                    "大家好！今天开会的时候，陈老师说下个星期一要考试。",
                    "他告诉我们，考试以前要多看书。",
                    "老师问大家有没有问题。",
                    "他还让我们星期五以前把作业发给他。",
                    "听说这次考试是一个小时。"
                  ]
                },
                "question": "¿Qué les pidió el profesor Chen?",
                "options": [
                  "Mandarle la tarea antes del viernes",
                  "Venir el sábado",
                  "Leer el periódico",
                  "No hacer preguntas"
                ]
              },
              "answer": "Mandarle la tarea antes del viernes",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zh.ex.mogpmcwu2d79us",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zh.ex.mogpmcwu2d79us",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "他太忙了，___早饭都没吃。",
                "translation": "Estaba tan ocupado que ni siquiera desayunó.",
                "options": [
                  "连",
                  "比",
                  "跟",
                  "对"
                ]
              },
              "answer": "连",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      }
    ],
    "readings": {
      "一": "yī",
      "下": "xià",
      "下个星期": "xià ge xīngqī",
      "不": "bù",
      "个": "gè",
      "中国": "Zhōngguó",
      "中文": "Zhōngwén",
      "为了": "wèile",
      "也": "yě",
      "书": "shū",
      "了": "le",
      "云南": "Yúnnán",
      "五": "wǔ",
      "什么": "shénme",
      "今天": "jīntiān",
      "他": "tā",
      "他们": "tāmen",
      "以前": "yǐqián",
      "作业": "zuòyè",
      "你": "nǐ",
      "先": "xiān",
      "八": "bā",
      "公司": "gōngsī",
      "关于": "guānyú",
      "再": "zài",
      "写": "xiě",
      "努力": "nǔlì",
      "医生": "yīshēng",
      "半": "bàn",
      "去": "qù",
      "发": "fā",
      "发烧": "fāshāo",
      "号": "hào",
      "司机": "sījī",
      "吃": "chī",
      "同学": "tóngxué",
      "吗": "ma",
      "听说": "tīngshuō",
      "告诉": "gàosu",
      "哪": "nǎ",
      "在": "zài",
      "多": "duō",
      "多大": "duō dà",
      "大学生": "dàxuéshēng",
      "大家": "dàjiā",
      "天": "tiān",
      "太": "tài",
      "奶奶": "nǎinai",
      "她": "tā",
      "好": "hǎo",
      "好吃": "hǎochī",
      "姐姐": "jiějie",
      "存钱": "cún qián",
      "学": "xué",
      "学校": "xuéxiào",
      "安娜": "Ānnà",
      "客户": "kèhù",
      "对": "duì",
      "对不起": "duìbuqǐ",
      "尊敬": "zūnjìng",
      "小": "xiǎo",
      "小时": "xiǎoshí",
      "希望": "xīwàng",
      "年": "nián",
      "年底": "niándǐ",
      "广场舞": "guǎngchǎngwǔ",
      "开会": "kāihuì",
      "开始": "kāishǐ",
      "张": "zhāng",
      "很": "hěn",
      "忙": "máng",
      "您好": "nín hǎo",
      "想": "xiǎng",
      "成功": "chénggōng",
      "我": "wǒ",
      "我们": "wǒmen",
      "手机": "shǒujī",
      "打电话": "dǎ diànhuà",
      "把": "bǎ",
      "新": "xīn",
      "旅游": "lǚyóu",
      "早饭": "zǎofàn",
      "星期五": "xīngqīwǔ",
      "是": "shì",
      "晚上": "wǎnshang",
      "月": "yuè",
      "有": "yǒu",
      "有没有": "yǒu méiyǒu",
      "来": "lái",
      "林小雨": "Lín Xiǎoyǔ",
      "次": "cì",
      "每天": "měitiān",
      "比": "bǐ",
      "没": "méi",
      "游戏": "yóuxì",
      "漂亮": "piàoliang",
      "照片": "zhàopiàn",
      "王明": "Wáng Míng",
      "玩": "wán",
      "生日": "shēngrì",
      "生病": "shēngbìng",
      "电": "diàn",
      "电池": "diànchí",
      "电脑": "diànnǎo",
      "男朋友": "nán péngyou",
      "留学": "liúxué",
      "的": "de",
      "的时候": "de shíhou",
      "看": "kàn",
      "碗": "wǎn",
      "经理": "jīnglǐ",
      "结婚": "jiéhūn",
      "给": "gěi",
      "老师": "lǎoshī",
      "考试": "kǎoshì",
      "联系": "liánxì",
      "能": "néng",
      "苹果": "píngguǒ",
      "菜单": "càidān",
      "要": "yào",
      "计划": "jìhuà",
      "认识": "rènshi",
      "让": "ràng",
      "说": "shuō",
      "请": "qǐng",
      "谁": "shéi",
      "跟": "gēn",
      "跳": "tiào",
      "辣": "là",
      "还": "hái",
      "这": "zhè",
      "连": "lián",
      "邻居": "línjū",
      "都": "dōu",
      "锻炼": "duànliàn",
      "问": "wèn",
      "问题": "wèntí",
      "陈": "Chén",
      "饿": "è",
      "马克": "Mǎkè",
      "高兴": "gāoxìng"
    }
  },
  "es-from-en": {
    "courseCode": "es-from-en",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Greetings and introductions",
        "units": 17
      },
      {
        "level": "A2",
        "firstUnitTitle": "What did you do on the weekend?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Life experiences",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "es.ex.grx3y9u5h2h3zz",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.es.ex.grx3y9u5h2h3zz",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "What does “¿cuántos años tienes?” mean?",
              "payload": {
                "type": "translation_choice",
                "word": "¿cuántos años tienes?",
                "options": [
                  "how old are you?",
                  "where are you from?",
                  "what's your name?",
                  "how are you?"
                ]
              },
              "answer": "how old are you?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "es.ex.n68lraii448nj8",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.es.ex.n68lraii448nj8",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Mi celular es ___ y blanco.",
                "translation": "My phone is small and white.",
                "options": [
                  "chico",
                  "chica",
                  "chicos",
                  "chicas"
                ]
              },
              "answer": "chico",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "es.ex.gvzvvp6yqlg67d",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.es.ex.gvzvvp6yqlg67d",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Quisiera ___ croissants, por favor.",
                "translation": "I’d like two croissants, please.",
                "options": [
                  "dos",
                  "doce",
                  "del",
                  "las"
                ]
              },
              "answer": "dos",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A1",
        "half": 2,
        "items": [
          {
            "sourceId": "es.ex.qxppcsyhvzif76",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.es.ex.qxppcsyhvzif76",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "La camiseta es muy ___.",
                "translation": "The T-shirt is very expensive.",
                "options": [
                  "cara",
                  "caro",
                  "caros",
                  "barata"
                ]
              },
              "answer": "cara",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "es.ex.zu6p0bl3ukro3h",
            "dimension": "sentences",
            "unit": 15,
            "exercise": {
              "id": "placement.es.ex.zu6p0bl3ukro3h",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "¿Cuándo es tu ___?",
                "translation": "When is your birthday?",
                "options": [
                  "cumpleaños",
                  "mes",
                  "año",
                  "primero"
                ]
              },
              "answer": "cumpleaños",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "es.ex.7r4lukpvn6ce3e",
            "dimension": "structures",
            "unit": 16,
            "exercise": {
              "id": "placement.es.ex.7r4lukpvn6ce3e",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "El",
                  "mar",
                  "es",
                  "más",
                  "lindo",
                  "que",
                  "la",
                  "ciudad"
                ],
                "translation": "The sea is nicer than the city."
              },
              "answer": "El mar es más lindo que la ciudad.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 1,
        "items": [
          {
            "sourceId": "es.ex.j9w0zfsx0atf5w",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.es.ex.j9w0zfsx0atf5w",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "¿Tienes el ___? — Sí, está en mi mochila.",
                "translation": "Have you got the passport? — Yes, it’s in my backpack.",
                "options": [
                  "pasaporte",
                  "aeropuerto",
                  "hotel",
                  "vuelo"
                ]
              },
              "answer": "pasaporte",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "es.ex.5cxjouij6f4bsd",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.es.ex.5cxjouij6f4bsd",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Tengo",
                  "muchos",
                  "recuerdos",
                  "de",
                  "mi",
                  "infancia"
                ],
                "translation": "I have lots of memories of my childhood."
              },
              "answer": "Tengo muchos recuerdos de mi infancia.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "es.ex.42tyzio918s70v",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.es.ex.42tyzio918s70v",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "es.stim.a2-u5-noticia",
                  "document": "message",
                  "setting": "Ana writes to her neighbor Mateo about something that happened in their street.",
                  "from": "Ana",
                  "to": "Mateo",
                  "lines": [
                    "Hola, Mateo. ¿Viste qué pasó anoche en la calle?",
                    "Llovía mucho y había poca luz.",
                    "Mientras yo estaba mirando la tele, escuché un ruido muy fuerte.",
                    "Fue un accidente: un carro chocó con un árbol.",
                    "Por suerte, el señor del carro estaba bien.",
                    "La policía llegó a los diez minutos."
                  ]
                },
                "question": "What was the weather like last night?",
                "options": [
                  "It was raining a lot",
                  "It was very hot",
                  "It was snowing",
                  "It was sunny"
                ]
              },
              "answer": "It was raining a lot",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 2,
        "items": [
          {
            "sourceId": "es.ex.s17pmyck07e8lz",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.es.ex.s17pmyck07e8lz",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Me",
                  "duele",
                  "la",
                  "pierna",
                  "y",
                  "tengo",
                  "fiebre"
                ],
                "translation": "My leg hurts and I have a fever."
              },
              "answer": "Me duele la pierna y tengo fiebre.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "es.ex.uv4h9upcjd88nl",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.es.ex.uv4h9upcjd88nl",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "es.stim.a2-u10-facultad",
                  "document": "message",
                  "setting": "A text message from Valentina (Valen) to her dad.",
                  "from": "Valen",
                  "to": "Papá",
                  "lines": [
                    "¡Hola, papá!",
                    "Te mando el mail de la facultad con el horario de los exámenes. ¿Lo recibiste?",
                    "Para leerlo, tienes que bajar la app de la facultad.",
                    "La contraseña te la mando por mensaje.",
                    "¿No funciona? Llámame esta noche.",
                    "Besos, Valen"
                  ]
                },
                "question": "What does her dad have to do to read the email?",
                "options": [
                  "Download the college app",
                  "Call the college",
                  "Change his password",
                  "Buy a new computer"
                ]
              },
              "answer": "Download the college app",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "es.ex.czhtlu56ovfe12",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.es.ex.czhtlu56ovfe12",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Nunca nos ___. Nos llevamos muy bien.",
                "translation": "We never argue. We get along very well.",
                "options": [
                  "peleamos",
                  "casamos",
                  "pelean",
                  "conocimos"
                ]
              },
              "answer": "peleamos",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 1,
        "items": [
          {
            "sourceId": "es.ex.75tastxjylvqt0",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.es.ex.75tastxjylvqt0",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Mi",
                  "pasatiempo",
                  "favorito",
                  "es",
                  "correr",
                  "en",
                  "el",
                  "parque"
                ],
                "translation": "My favorite hobby is running in the park."
              },
              "answer": "Mi pasatiempo favorito es correr en el parque.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "es.ex.ludeuhaz89mzyf",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.es.ex.ludeuhaz89mzyf",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "es.stim.b1-u4-cafeteria",
                  "document": "post",
                  "setting": "Tomás writes about his plans on his birthday.",
                  "title": "Dentro de cinco años…",
                  "from": "Tomás",
                  "lines": [
                    "Hoy es mi cumpleaños y pensé mucho en mi futuro.",
                    "¿Dónde estaré dentro de cinco años?",
                    "Todavía no lo sé, pero tengo un proyecto: quiero abrir una pequeña cafetería en Oaxaca.",
                    "Primero, trabajaré dos años en un café de Puebla para aprender.",
                    "Después, en mi cafetería pondré mesas en la calle y habrá música los viernes.",
                    "Si no sale bien, por lo menos sabré que lo intenté."
                  ]
                },
                "question": "What will Tomás know if his project doesn’t work out?",
                "options": [
                  "That at least he tried",
                  "That he has to go back to Puebla",
                  "That he needs more money",
                  "That Oaxaca was a bad idea"
                ]
              },
              "answer": "That at least he tried",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "es.ex.q6guna6l0ldfxj",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.es.ex.q6guna6l0ldfxj",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Es importante que ___ la carta antes de la fecha límite.",
                "translation": "It’s important that you send the letter before the deadline.",
                "options": [
                  "mandes",
                  "mandas",
                  "mandar",
                  "mandaste"
                ]
              },
              "answer": "mandes",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 2,
        "items": [
          {
            "sourceId": "es.ex.z80xwx73bdxpou",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.es.ex.z80xwx73bdxpou",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Te",
                  "lo",
                  "mando",
                  "por",
                  "mensaje",
                  "esta",
                  "noche"
                ],
                "translation": "I’ll send it to you in a message tonight."
              },
              "answer": "Te lo mando por mensaje esta noche.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "es.ex.6sapqtwv3eatgj",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.es.ex.6sapqtwv3eatgj",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "es.stim.b1-u10-articulo",
                  "document": "description",
                  "setting": "A newspaper article the day after the storm.",
                  "title": "El día después de la tormenta",
                  "lines": [
                    "La tormenta de Veracruz terminó ayer por la tarde.",
                    "Según el gobierno, más de 300 casas tienen problemas con el agua.",
                    "Una testigo, Rosa, contó que el agua llegó a su cocina en diez minutos.",
                    "Su vecino explicó que era la tormenta más fuerte del año.",
                    "El gobierno anunció que las escuelas iban a abrir el lunes.",
                    "Hoy ya hay sol en la ciudad."
                  ]
                },
                "question": "What did Rosa tell the newspaper?",
                "options": [
                  "That the water reached her kitchen in ten minutes",
                  "That it was the strongest storm of the year",
                  "That 300 houses have problems with water",
                  "That the schools were going to open on Monday"
                ]
              },
              "answer": "That the water reached her kitchen in ten minutes",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "es.ex.952hlho64rewrx",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.es.ex.952hlho64rewrx",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Me ___: ahora estoy de acuerdo contigo.",
                "translation": "You’ve convinced me: now I agree with you.",
                "options": [
                  "convenciste",
                  "convencer",
                  "confiar"
                ]
              },
              "answer": "convenciste",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      }
    ]
  },
  "en-from-pt": {
    "courseCode": "en-from-pt",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Cumprimentos e apresentações",
        "units": 14
      },
      {
        "level": "A2",
        "firstUnitTitle": "O passado de to be",
        "units": 17
      },
      {
        "level": "B1",
        "firstUnitTitle": "Experiências de vida",
        "units": 12
      },
      {
        "level": "B2",
        "firstUnitTitle": "Dizer as coisas com nuance",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "ept.ex.we4zomscicfwsg",
            "dimension": "vocabulary",
            "unit": 2,
            "exercise": {
              "id": "placement.ept.ex.we4zomscicfwsg",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "O que significa “friend”?",
              "payload": {
                "type": "translation_choice",
                "word": "friend",
                "options": [
                  "amigo / amiga",
                  "professor / professora",
                  "estudante",
                  "nome"
                ]
              },
              "answer": "amigo / amiga",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.e18xoxd43bb1vf",
            "dimension": "grammar",
            "unit": 4,
            "exercise": {
              "id": "placement.ept.ex.e18xoxd43bb1vf",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "I ___ a brother.",
                "translation": "Tenho um irmão.",
                "options": [
                  "have",
                  "has",
                  "am",
                  "is"
                ]
              },
              "answer": "have",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.54g4iknoscze26",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.ept.ex.54g4iknoscze26",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "I am ___. I want water.",
                "translation": "Estou com sede. Quero água.",
                "options": [
                  "thirsty",
                  "hungry",
                  "tired",
                  "happy"
                ]
              },
              "answer": "thirsty",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A1",
        "half": 2,
        "items": [
          {
            "sourceId": "ept.ex.0u2xawo0n92gf5",
            "dimension": "grammar",
            "unit": 9,
            "exercise": {
              "id": "placement.ept.ex.0u2xawo0n92gf5",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "My birthday is ___ May.",
                "translation": "Meu aniversário é em maio.",
                "options": [
                  "in",
                  "on",
                  "at",
                  "to"
                ]
              },
              "answer": "in",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.ar8j75bcbfrs2j",
            "dimension": "sentences",
            "unit": 11,
            "exercise": {
              "id": "placement.ept.ex.ar8j75bcbfrs2j",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Blue is my ___ color.",
                "translation": "Azul é a minha cor favorita.",
                "options": [
                  "favorite",
                  "fun",
                  "very",
                  "like"
                ]
              },
              "answer": "favorite",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.ocs7ffjet8v06a",
            "dimension": "structures",
            "unit": 13,
            "exercise": {
              "id": "placement.ept.ex.ocs7ffjet8v06a",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "What",
                  "is",
                  "your",
                  "email"
                ],
                "translation": "Qual é o seu e-mail?"
              },
              "answer": "What is your email?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 1,
        "items": [
          {
            "sourceId": "ept.ex.opblhtnb8esgrz",
            "dimension": "sentences",
            "unit": 4,
            "exercise": {
              "id": "placement.ept.ex.opblhtnb8esgrz",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Can you take a ___ of us?",
                "translation": "Você pode tirar uma foto da gente?",
                "options": [
                  "photo",
                  "map",
                  "ticket",
                  "trip"
                ]
              },
              "answer": "photo",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.qh05pkb0ps8xwd",
            "dimension": "structures",
            "unit": 5,
            "exercise": {
              "id": "placement.ept.ex.qh05pkb0ps8xwd",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "The",
                  "children",
                  "are",
                  "laughing",
                  "in",
                  "the",
                  "garden"
                ],
                "translation": "As crianças estão rindo no jardim."
              },
              "answer": "The children are laughing in the garden.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.6ve6t10aknlf1e",
            "dimension": "context",
            "unit": 7,
            "exercise": {
              "id": "placement.ept.ex.6ve6t10aknlf1e",
              "lessonId": null,
              "position": 9,
              "type": "short_answer",
              "skill": "sentence_building",
              "prompt": "Responda em inglês",
              "payload": {
                "type": "short_answer",
                "question": "Who is taller, you or your father? (meu pai)",
                "translation": "Quem é mais alto, você ou seu pai?"
              },
              "answer": "My father is taller.",
              "acceptedAnswers": [
                "My father.",
                "My dad.",
                "My dad is taller.",
                "My father is taller than me."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 30,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 2,
        "items": [
          {
            "sourceId": "ept.ex.3a6rx38jzedqyr",
            "dimension": "structures",
            "unit": 12,
            "exercise": {
              "id": "placement.ept.ex.3a6rx38jzedqyr",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "I",
                  "have",
                  "never",
                  "seen",
                  "a",
                  "famous",
                  "person"
                ],
                "translation": "Nunca vi uma pessoa famosa."
              },
              "answer": "I have never seen a famous person.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.yls6q6pg4eop7c",
            "dimension": "context",
            "unit": 14,
            "exercise": {
              "id": "placement.ept.ex.yls6q6pg4eop7c",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ept.stim.a2-u14-party",
                  "document": "message",
                  "setting": "Mia escreve para os amigos.",
                  "from": "Mia",
                  "lines": [
                    "Hi friends!",
                    "It's my birthday on Saturday!",
                    "Would you like to come to my party?",
                    "It's at my house at eight.",
                    "We can dance and sing together. I hope you're free!",
                    "Mia"
                  ]
                },
                "question": "O que a Mia está comemorando?",
                "options": [
                  "O aniversário dela",
                  "Uma festa do trabalho",
                  "Que ela se mudou",
                  "Um show"
                ]
              },
              "answer": "O aniversário dela",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 45,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.54j5prnk3sfn61",
            "dimension": "grammar",
            "unit": 16,
            "exercise": {
              "id": "placement.ept.ex.54j5prnk3sfn61",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Thanks for your email. I'll ___ you the photos tonight.",
                "translation": "Obrigado pelo seu e-mail. Hoje à noite eu te mando as fotos.",
                "options": [
                  "send",
                  "sending",
                  "sends",
                  "reply"
                ]
              },
              "answer": "send",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 1,
        "items": [
          {
            "sourceId": "ept.ex.47esoui7nigrri",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.ept.ex.47esoui7nigrri",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "I",
                  "practice",
                  "the",
                  "piano",
                  "every",
                  "day"
                ],
                "translation": "Pratico piano todos os dias."
              },
              "answer": "I practice the piano every day.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.862tq5jnc3fclg",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.ept.ex.862tq5jnc3fclg",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ept.stim.b1-u4-course",
                  "document": "email",
                  "setting": "Kate escreve para uma escola de idiomas.",
                  "from": "Kate Brown",
                  "title": "Summer course",
                  "lines": [
                    "Dear Sir or Madam,",
                    "I would like to apply for the summer English course.",
                    "I am a nurse, and my goal is to work abroad in the future.",
                    "I am free from July until September.",
                    "I look forward to hearing from you.",
                    "Best wishes, Kate Brown"
                  ]
                },
                "question": "Por que a Kate quer fazer o curso?",
                "options": [
                  "Quer trabalhar no exterior no futuro",
                  "Quer ser professora",
                  "Precisa de um emprego de enfermeira",
                  "Vai se aposentar"
                ]
              },
              "answer": "Quer trabalhar no exterior no futuro",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.5ak0yaj1p8ijse",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.ept.ex.5ak0yaj1p8ijse",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Are we ___ to eat in the classroom?",
                "translation": "A gente pode comer na sala de aula?",
                "options": [
                  "allowed",
                  "must",
                  "have",
                  "need"
                ]
              },
              "answer": "allowed",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 2,
        "items": [
          {
            "sourceId": "ept.ex.rsandeikh8i015",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.ept.ex.rsandeikh8i015",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "This",
                  "is",
                  "the",
                  "app",
                  "that",
                  "I",
                  "use",
                  "every",
                  "day"
                ],
                "translation": "Este é o app que eu uso todos os dias."
              },
              "answer": "This is the app that I use every day.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.sftxlrwi799fc0",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.ept.ex.sftxlrwi799fc0",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ept.stim.b1-u10-fake",
                  "document": "post",
                  "setting": "Um jornalista escreve sobre notícias falsas.",
                  "from": "Ben",
                  "title": "Check before you share",
                  "lines": [
                    "Last week, a lot of people shared an article which said that the city zoo was closing.",
                    "It was fake news. The zoo explained that it was open as usual.",
                    "Before you share a story, check the source.",
                    "Is it a real newspaper? Has the story been on other news sites?"
                  ]
                },
                "question": "O que dizia a matéria falsa?",
                "options": [
                  "Que o zoológico ia fechar",
                  "Que o zoológico era de graça",
                  "Que iam abrir um zoológico novo",
                  "Que havia um incêndio"
                ]
              },
              "answer": "Que o zoológico ia fechar",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.gil9q53d8cvmcq",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.ept.ex.gil9q53d8cvmcq",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "I wish I ___ more free time.",
                "translation": "Quem me dera ter mais tempo livre.",
                "options": [
                  "had",
                  "have",
                  "will have",
                  "having"
                ]
              },
              "answer": "had",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B2",
        "half": 1,
        "items": [
          {
            "sourceId": "ept.ex.ijuy81kclr45o0",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.ept.ex.ijuy81kclr45o0",
              "lessonId": null,
              "position": 19,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "She",
                  "turned",
                  "down",
                  "the",
                  "offer",
                  "because",
                  "of",
                  "the",
                  "hours"
                ],
                "translation": "Ela recusou a oferta por causa dos horários."
              },
              "answer": "She turned down the offer because of the hours.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.e5mkxxtp2yq4g5",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.ept.ex.e5mkxxtp2yq4g5",
              "lessonId": null,
              "position": 20,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ept.stim.b2-u6-sorry",
                  "document": "message",
                  "setting": "Uma mensagem de desculpas entre amigos.",
                  "from": "Sara",
                  "to": "Max",
                  "lines": [
                    "Hi Max, I'm sorry I didn't reply. I wasn't angry with you. My first week at the new job was awful, and I was in a terrible mood.",
                    "Your joke was a bit much, but I know you didn’t mean it. I was being too sensitive.",
                    "I'm really grateful that you called last night. You always know how to cheer me up.",
                    "I promise I won't disappear like that again. I hate letting my friends down. Coffee on Saturday? Sara"
                  ]
                },
                "question": "Por que Sara não respondia às mensagens?",
                "options": [
                  "Teve uma primeira semana horrível no trabalho e estava de péssimo humor",
                  "Estava brava com Max",
                  "Tinha perdido o celular",
                  "Estava viajando"
                ]
              },
              "answer": "Teve uma primeira semana horrível no trabalho e estava de péssimo humor",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.g3x0p11jmbonwd",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.ept.ex.g3x0p11jmbonwd",
              "lessonId": null,
              "position": 21,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "This phone is twice as expensive ___ that one.",
                "translation": "Este celular é duas vezes mais caro que aquele.",
                "options": [
                  "as",
                  "than",
                  "like",
                  "that"
                ]
              },
              "answer": "as",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B2",
        "half": 2,
        "items": [
          {
            "sourceId": "ept.ex.8ljjegaaj3gs0n",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.ept.ex.8ljjegaaj3gs0n",
              "lessonId": null,
              "position": 22,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "She",
                  "suggested",
                  "checking",
                  "the",
                  "official",
                  "website"
                ],
                "translation": "Ela sugeriu consultar o site oficial."
              },
              "answer": "She suggested checking the official website.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.f5hiy7eiwxjx8s",
            "dimension": "context",
            "unit": 11,
            "exercise": {
              "id": "placement.ept.ex.f5hiy7eiwxjx8s",
              "lessonId": null,
              "position": 23,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ept.stim.b2-u11-story",
                  "document": "post",
                  "setting": "O começo de um conto.",
                  "title": "The Lighthouse — Chapter 1",
                  "lines": [
                    "Having missed the last train, Elena set off on foot along the dark coast road.",
                    "Never had she felt so alone. The wind was cold, and the only sound was the sea.",
                    "Walking past the old lighthouse, she noticed a light in the window. It had been empty for twenty years.",
                    "Hardly had she stopped when the door opened, and a voice called her name.",
                    "Little did she know that this night would change her life."
                  ]
                },
                "question": "Por que a Elena caminhava sozinha pela estrada da costa?",
                "options": [
                  "Porque tinha perdido o último trem",
                  "Porque queria ver o farol",
                  "Porque gostava de caminhar à noite",
                  "Porque alguém a esperava"
                ]
              },
              "answer": "Porque tinha perdido o último trem",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "ept.ex.m3f61qffgh60pg",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.ept.ex.m3f61qffgh60pg",
              "lessonId": null,
              "position": 24,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Never ___ she felt so alone.",
                "translation": "Ela nunca tinha se sentido tão sozinha.",
                "options": [
                  "had",
                  "has",
                  "did",
                  "was"
                ]
              },
              "answer": "had",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      }
    ]
  },
  "en-from-it": {
    "courseCode": "en-from-it",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Saluti e presentazioni",
        "units": 14
      },
      {
        "level": "A2",
        "firstUnitTitle": "Il passato di to be",
        "units": 17
      },
      {
        "level": "B1",
        "firstUnitTitle": "Esperienze di vita",
        "units": 12
      },
      {
        "level": "B2",
        "firstUnitTitle": "Dire le cose con le sfumature giuste",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "eit.ex.uph3x0xi2dstaw",
            "dimension": "vocabulary",
            "unit": 2,
            "exercise": {
              "id": "placement.eit.ex.uph3x0xi2dstaw",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Che cosa significa “friend”?",
              "payload": {
                "type": "translation_choice",
                "word": "friend",
                "options": [
                  "amico / amica",
                  "professore / professoressa",
                  "studente",
                  "nome"
                ]
              },
              "answer": "amico / amica",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.rx73idq2oewgpf",
            "dimension": "grammar",
            "unit": 4,
            "exercise": {
              "id": "placement.eit.ex.rx73idq2oewgpf",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "I ___ a brother.",
                "translation": "Ho un fratello.",
                "options": [
                  "have",
                  "has",
                  "am",
                  "is"
                ]
              },
              "answer": "have",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.3qumpun963q8kc",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.eit.ex.3qumpun963q8kc",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "I am ___. I want water.",
                "translation": "Ho sete. Voglio dell’acqua.",
                "options": [
                  "thirsty",
                  "hungry",
                  "tired",
                  "happy"
                ]
              },
              "answer": "thirsty",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A1",
        "half": 2,
        "items": [
          {
            "sourceId": "eit.ex.y36tcjxmt24hld",
            "dimension": "grammar",
            "unit": 9,
            "exercise": {
              "id": "placement.eit.ex.y36tcjxmt24hld",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "My birthday is ___ May.",
                "translation": "Il mio compleanno è a maggio.",
                "options": [
                  "in",
                  "on",
                  "at",
                  "to"
                ]
              },
              "answer": "in",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.8yg88afcoig9ez",
            "dimension": "sentences",
            "unit": 11,
            "exercise": {
              "id": "placement.eit.ex.8yg88afcoig9ez",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Blue is my ___ color.",
                "translation": "Il blu è il mio colore preferito.",
                "options": [
                  "favorite",
                  "fun",
                  "very",
                  "like"
                ]
              },
              "answer": "favorite",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.v0d3anjlxz1dqh",
            "dimension": "structures",
            "unit": 13,
            "exercise": {
              "id": "placement.eit.ex.v0d3anjlxz1dqh",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "What",
                  "is",
                  "your",
                  "email"
                ],
                "translation": "Qual è la tua email?"
              },
              "answer": "What is your email?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 1,
        "items": [
          {
            "sourceId": "eit.ex.lb30mq4ab9wmzt",
            "dimension": "sentences",
            "unit": 4,
            "exercise": {
              "id": "placement.eit.ex.lb30mq4ab9wmzt",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Can you take a ___ of us?",
                "translation": "Ci fai una foto?",
                "options": [
                  "photo",
                  "map",
                  "ticket",
                  "trip"
                ]
              },
              "answer": "photo",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.4ej9gn6fp655yo",
            "dimension": "structures",
            "unit": 5,
            "exercise": {
              "id": "placement.eit.ex.4ej9gn6fp655yo",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "The",
                  "children",
                  "are",
                  "laughing",
                  "in",
                  "the",
                  "garden"
                ],
                "translation": "I bambini stanno ridendo in giardino."
              },
              "answer": "The children are laughing in the garden.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.qpbkto91y0ybve",
            "dimension": "context",
            "unit": 7,
            "exercise": {
              "id": "placement.eit.ex.qpbkto91y0ybve",
              "lessonId": null,
              "position": 9,
              "type": "short_answer",
              "skill": "sentence_building",
              "prompt": "Rispondi in inglese",
              "payload": {
                "type": "short_answer",
                "question": "Who is taller, you or your father? (mio padre)",
                "translation": "Chi è più alto, tu o tuo padre?"
              },
              "answer": "My father is taller.",
              "acceptedAnswers": [
                "My father.",
                "My dad.",
                "My dad is taller.",
                "My father is taller than me."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 30,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 2,
        "items": [
          {
            "sourceId": "eit.ex.r38qnnkbpvwwec",
            "dimension": "structures",
            "unit": 12,
            "exercise": {
              "id": "placement.eit.ex.r38qnnkbpvwwec",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "I",
                  "have",
                  "never",
                  "seen",
                  "a",
                  "famous",
                  "person"
                ],
                "translation": "Non ho mai visto una persona famosa."
              },
              "answer": "I have never seen a famous person.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.dhazm9pif7ynh4",
            "dimension": "context",
            "unit": 14,
            "exercise": {
              "id": "placement.eit.ex.dhazm9pif7ynh4",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "eit.stim.a2-u14-party",
                  "document": "message",
                  "setting": "Mia scrive ai suoi amici.",
                  "from": "Mia",
                  "lines": [
                    "Hi friends!",
                    "It's my birthday on Saturday!",
                    "Would you like to come to my party?",
                    "It's at my house at eight.",
                    "We can dance and sing together. I hope you're free!",
                    "Mia"
                  ]
                },
                "question": "Che cosa festeggia Mia?",
                "options": [
                  "Il suo compleanno",
                  "Una festa di lavoro",
                  "Che ha cambiato casa",
                  "Un concerto"
                ]
              },
              "answer": "Il suo compleanno",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 45,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.ianx861ab66vx9",
            "dimension": "grammar",
            "unit": 16,
            "exercise": {
              "id": "placement.eit.ex.ianx861ab66vx9",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Thanks for your email. I'll ___ you the photos tonight.",
                "translation": "Grazie per la tua email. Stasera ti mando le foto.",
                "options": [
                  "send",
                  "sending",
                  "sends",
                  "reply"
                ]
              },
              "answer": "send",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 1,
        "items": [
          {
            "sourceId": "eit.ex.rvhvo25mi65hja",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.eit.ex.rvhvo25mi65hja",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "I",
                  "practice",
                  "the",
                  "piano",
                  "every",
                  "day"
                ],
                "translation": "Mi esercito al pianoforte tutti i giorni."
              },
              "answer": "I practice the piano every day.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.t62dv85vm1gyd6",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.eit.ex.t62dv85vm1gyd6",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "eit.stim.b1-u4-course",
                  "document": "email",
                  "setting": "Kate scrive a una scuola di lingue.",
                  "from": "Kate Brown",
                  "title": "Summer course",
                  "lines": [
                    "Dear Sir or Madam,",
                    "I would like to apply for the summer English course.",
                    "I am a nurse, and my goal is to work abroad in the future.",
                    "I am free from July until September.",
                    "I look forward to hearing from you.",
                    "Best wishes, Kate Brown"
                  ]
                },
                "question": "Perché Kate vuole fare il corso?",
                "options": [
                  "In futuro vuole lavorare all’estero",
                  "Vuole diventare insegnante",
                  "Ha bisogno di un lavoro da infermiera",
                  "Sta per andare in pensione"
                ]
              },
              "answer": "In futuro vuole lavorare all’estero",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.eq7of2gvgv4988",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.eit.ex.eq7of2gvgv4988",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Are we ___ to eat in the classroom?",
                "translation": "Si può mangiare in aula?",
                "options": [
                  "allowed",
                  "must",
                  "have",
                  "need"
                ]
              },
              "answer": "allowed",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 2,
        "items": [
          {
            "sourceId": "eit.ex.q1swsyy64n8w0l",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.eit.ex.q1swsyy64n8w0l",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "This",
                  "is",
                  "the",
                  "app",
                  "that",
                  "I",
                  "use",
                  "every",
                  "day"
                ],
                "translation": "Questa è l’app che uso ogni giorno."
              },
              "answer": "This is the app that I use every day.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.i1th892pjv9ts7",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.eit.ex.i1th892pjv9ts7",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "eit.stim.b1-u10-fake",
                  "document": "post",
                  "setting": "Un giornalista scrive sulle notizie false.",
                  "from": "Ben",
                  "title": "Check before you share",
                  "lines": [
                    "Last week, a lot of people shared an article which said that the city zoo was closing.",
                    "It was fake news. The zoo explained that it was open as usual.",
                    "Before you share a story, check the source.",
                    "Is it a real newspaper? Has the story been on other news sites?"
                  ]
                },
                "question": "Che cosa diceva l’articolo falso?",
                "options": [
                  "Che lo zoo stava per chiudere",
                  "Che lo zoo era gratis",
                  "Che aprivano uno zoo nuovo",
                  "Che c’era un incendio"
                ]
              },
              "answer": "Che lo zoo stava per chiudere",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.d1je7z64u6sbae",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.eit.ex.d1je7z64u6sbae",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "I wish I ___ more free time.",
                "translation": "Magari avessi più tempo libero.",
                "options": [
                  "had",
                  "have",
                  "will have",
                  "having"
                ]
              },
              "answer": "had",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B2",
        "half": 1,
        "items": [
          {
            "sourceId": "eit.ex.s6qysndur5l0wy",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.eit.ex.s6qysndur5l0wy",
              "lessonId": null,
              "position": 19,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "She",
                  "turned",
                  "down",
                  "the",
                  "offer",
                  "because",
                  "of",
                  "the",
                  "hours"
                ],
                "translation": "Ha rifiutato l’offerta per via degli orari."
              },
              "answer": "She turned down the offer because of the hours.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.kd3v0am1750g4u",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.eit.ex.kd3v0am1750g4u",
              "lessonId": null,
              "position": 20,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "eit.stim.b2-u6-sorry",
                  "document": "message",
                  "setting": "Un messaggio di scuse tra amici.",
                  "from": "Sara",
                  "to": "Max",
                  "lines": [
                    "Hi Max, I'm sorry I didn't reply. I wasn't angry with you. My first week at the new job was awful, and I was in a terrible mood.",
                    "Your joke was a bit much, but I know you didn’t mean it. I was being too sensitive.",
                    "I'm really grateful that you called last night. You always know how to cheer me up.",
                    "I promise I won't disappear like that again. I hate letting my friends down. Coffee on Saturday? Sara"
                  ]
                },
                "question": "Perché Sara non rispondeva ai messaggi?",
                "options": [
                  "Ha avuto una prima settimana di lavoro terribile ed era di pessimo umore",
                  "Era arrabbiata con Max",
                  "Aveva perso il telefono",
                  "Era in viaggio"
                ]
              },
              "answer": "Ha avuto una prima settimana di lavoro terribile ed era di pessimo umore",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.dhshn7zkunyxo0",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.eit.ex.dhshn7zkunyxo0",
              "lessonId": null,
              "position": 21,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "This phone is twice as expensive ___ that one.",
                "translation": "Questo telefono è due volte più caro di quello.",
                "options": [
                  "as",
                  "than",
                  "like",
                  "that"
                ]
              },
              "answer": "as",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B2",
        "half": 2,
        "items": [
          {
            "sourceId": "eit.ex.as9nf8y5j2zewu",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.eit.ex.as9nf8y5j2zewu",
              "lessonId": null,
              "position": 22,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "She",
                  "suggested",
                  "checking",
                  "the",
                  "official",
                  "website"
                ],
                "translation": "Ha suggerito di consultare il sito ufficiale."
              },
              "answer": "She suggested checking the official website.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.5h7olmn0d9whc4",
            "dimension": "context",
            "unit": 11,
            "exercise": {
              "id": "placement.eit.ex.5h7olmn0d9whc4",
              "lessonId": null,
              "position": 23,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "eit.stim.b2-u11-story",
                  "document": "post",
                  "setting": "L’inizio di un racconto.",
                  "title": "The Lighthouse — Chapter 1",
                  "lines": [
                    "Having missed the last train, Elena set off on foot along the dark coast road.",
                    "Never had she felt so alone. The wind was cold, and the only sound was the sea.",
                    "Walking past the old lighthouse, she noticed a light in the window. It had been empty for twenty years.",
                    "Hardly had she stopped when the door opened, and a voice called her name.",
                    "Little did she know that this night would change her life."
                  ]
                },
                "question": "Perché Elena camminava da sola lungo la strada costiera?",
                "options": [
                  "Perché aveva perso l’ultimo treno",
                  "Perché voleva vedere il faro",
                  "Perché le piaceva camminare di notte",
                  "Perché qualcuno la aspettava"
                ]
              },
              "answer": "Perché aveva perso l’ultimo treno",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "eit.ex.hlwlfoypsum56z",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.eit.ex.hlwlfoypsum56z",
              "lessonId": null,
              "position": 24,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Never ___ she felt so alone.",
                "translation": "Non si era mai sentita così sola.",
                "options": [
                  "had",
                  "has",
                  "did",
                  "was"
                ]
              },
              "answer": "had",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      }
    ]
  },
  "en-from-fr": {
    "courseCode": "en-from-fr",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Salutations et présentations",
        "units": 14
      },
      {
        "level": "A2",
        "firstUnitTitle": "Le passé de to be",
        "units": 17
      },
      {
        "level": "B1",
        "firstUnitTitle": "Expériences de vie",
        "units": 12
      },
      {
        "level": "B2",
        "firstUnitTitle": "Dire les choses avec nuance",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "efr.ex.9t444fl39bpoog",
            "dimension": "vocabulary",
            "unit": 2,
            "exercise": {
              "id": "placement.efr.ex.9t444fl39bpoog",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Que veut dire « friend » ?",
              "payload": {
                "type": "translation_choice",
                "word": "friend",
                "options": [
                  "ami / amie",
                  "professeur / professeure",
                  "étudiant / étudiante",
                  "nom"
                ]
              },
              "answer": "ami / amie",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.kqkrb1pct2kjnd",
            "dimension": "grammar",
            "unit": 4,
            "exercise": {
              "id": "placement.efr.ex.kqkrb1pct2kjnd",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "I ___ a brother.",
                "translation": "J’ai un frère.",
                "options": [
                  "have",
                  "has",
                  "am",
                  "is"
                ]
              },
              "answer": "have",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.8qmw3d9ofq9ay2",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.efr.ex.8qmw3d9ofq9ay2",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "I am ___. I want water.",
                "translation": "J’ai soif. Je veux de l’eau.",
                "options": [
                  "thirsty",
                  "hungry",
                  "tired",
                  "happy"
                ]
              },
              "answer": "thirsty",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A1",
        "half": 2,
        "items": [
          {
            "sourceId": "efr.ex.jau5skbbopoyh2",
            "dimension": "grammar",
            "unit": 9,
            "exercise": {
              "id": "placement.efr.ex.jau5skbbopoyh2",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "My birthday is ___ May.",
                "translation": "Mon anniversaire est en mai.",
                "options": [
                  "in",
                  "on",
                  "at",
                  "to"
                ]
              },
              "answer": "in",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.w9ocrkic0goab6",
            "dimension": "sentences",
            "unit": 11,
            "exercise": {
              "id": "placement.efr.ex.w9ocrkic0goab6",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Blue is my ___ color.",
                "translation": "Le bleu est ma couleur préférée.",
                "options": [
                  "favorite",
                  "fun",
                  "very",
                  "like"
                ]
              },
              "answer": "favorite",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.zfm1z2kjk6eluf",
            "dimension": "structures",
            "unit": 13,
            "exercise": {
              "id": "placement.efr.ex.zfm1z2kjk6eluf",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "What",
                  "is",
                  "your",
                  "email"
                ],
                "translation": "Quelle est ton adresse e-mail ?"
              },
              "answer": "What is your email?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 1,
        "items": [
          {
            "sourceId": "efr.ex.36gkoot0scwo6a",
            "dimension": "sentences",
            "unit": 4,
            "exercise": {
              "id": "placement.efr.ex.36gkoot0scwo6a",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Can you take a ___ of us?",
                "translation": "Tu peux nous prendre en photo ?",
                "options": [
                  "photo",
                  "map",
                  "ticket",
                  "trip"
                ]
              },
              "answer": "photo",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.90zd4ac320p974",
            "dimension": "structures",
            "unit": 5,
            "exercise": {
              "id": "placement.efr.ex.90zd4ac320p974",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "The",
                  "children",
                  "are",
                  "laughing",
                  "in",
                  "the",
                  "garden"
                ],
                "translation": "Les enfants sont en train de rire dans le jardin."
              },
              "answer": "The children are laughing in the garden.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.2f8nu9v8vd7hf2",
            "dimension": "context",
            "unit": 7,
            "exercise": {
              "id": "placement.efr.ex.2f8nu9v8vd7hf2",
              "lessonId": null,
              "position": 9,
              "type": "short_answer",
              "skill": "sentence_building",
              "prompt": "Réponds en anglais",
              "payload": {
                "type": "short_answer",
                "question": "Who is taller, you or your father? (mon père)",
                "translation": "Qui est le plus grand, toi ou ton père ?"
              },
              "answer": "My father is taller.",
              "acceptedAnswers": [
                "My father.",
                "My dad.",
                "My dad is taller.",
                "My father is taller than me."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 30,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "A2",
        "half": 2,
        "items": [
          {
            "sourceId": "efr.ex.929ogbbc43hj4p",
            "dimension": "structures",
            "unit": 12,
            "exercise": {
              "id": "placement.efr.ex.929ogbbc43hj4p",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "I",
                  "have",
                  "never",
                  "seen",
                  "a",
                  "famous",
                  "person"
                ],
                "translation": "Je n’ai jamais vu de personne célèbre."
              },
              "answer": "I have never seen a famous person.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.9y9f8xck8ym4sn",
            "dimension": "context",
            "unit": 14,
            "exercise": {
              "id": "placement.efr.ex.9y9f8xck8ym4sn",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "efr.stim.a2-u14-party",
                  "document": "message",
                  "setting": "Mia écrit à ses amis.",
                  "from": "Mia",
                  "lines": [
                    "Hi friends!",
                    "It's my birthday on Saturday!",
                    "Would you like to come to my party?",
                    "It's at my house at eight.",
                    "We can dance and sing together. I hope you're free!",
                    "Mia"
                  ]
                },
                "question": "Que fête Mia ?",
                "options": [
                  "Son anniversaire",
                  "Une fête du travail",
                  "Son déménagement",
                  "Un concert"
                ]
              },
              "answer": "Son anniversaire",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 45,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.63m0tmjbv99rgc",
            "dimension": "grammar",
            "unit": 16,
            "exercise": {
              "id": "placement.efr.ex.63m0tmjbv99rgc",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Thanks for your email. I'll ___ you the photos tonight.",
                "translation": "Merci pour ton e-mail. Je t’envoie les photos ce soir.",
                "options": [
                  "send",
                  "sending",
                  "sends",
                  "reply"
                ]
              },
              "answer": "send",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 1,
        "items": [
          {
            "sourceId": "efr.ex.v6yx1fk8n2c6l2",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.efr.ex.v6yx1fk8n2c6l2",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "I",
                  "practice",
                  "the",
                  "piano",
                  "every",
                  "day"
                ],
                "translation": "Je fais du piano tous les jours."
              },
              "answer": "I practice the piano every day.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.u1vreocjj1z5io",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.efr.ex.u1vreocjj1z5io",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "efr.stim.b1-u4-course",
                  "document": "email",
                  "setting": "Kate écrit à une école de langues.",
                  "from": "Kate Brown",
                  "title": "Summer course",
                  "lines": [
                    "Dear Sir or Madam,",
                    "I would like to apply for the summer English course.",
                    "I am a nurse, and my goal is to work abroad in the future.",
                    "I am free from July until September.",
                    "I look forward to hearing from you.",
                    "Best wishes, Kate Brown"
                  ]
                },
                "question": "Pourquoi Kate veut-elle suivre ce cours ?",
                "options": [
                  "Elle veut travailler à l’étranger plus tard",
                  "Elle veut devenir professeure",
                  "Elle a besoin d’un poste d’infirmière",
                  "Elle va prendre sa retraite"
                ]
              },
              "answer": "Elle veut travailler à l’étranger plus tard",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.1x057qy3veib3q",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.efr.ex.1x057qy3veib3q",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Are we ___ to eat in the classroom?",
                "translation": "On a le droit de manger dans la salle de classe ?",
                "options": [
                  "allowed",
                  "must",
                  "have",
                  "need"
                ]
              },
              "answer": "allowed",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B1",
        "half": 2,
        "items": [
          {
            "sourceId": "efr.ex.yf9afb1my7qht1",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.efr.ex.yf9afb1my7qht1",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "This",
                  "is",
                  "the",
                  "app",
                  "that",
                  "I",
                  "use",
                  "every",
                  "day"
                ],
                "translation": "C’est l’appli que j’utilise tous les jours."
              },
              "answer": "This is the app that I use every day.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.zzxhgxdcg6r3hp",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.efr.ex.zzxhgxdcg6r3hp",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "efr.stim.b1-u10-fake",
                  "document": "post",
                  "setting": "Un journaliste écrit sur les fausses informations.",
                  "from": "Ben",
                  "title": "Check before you share",
                  "lines": [
                    "Last week, a lot of people shared an article which said that the city zoo was closing.",
                    "It was fake news. The zoo explained that it was open as usual.",
                    "Before you share a story, check the source.",
                    "Is it a real newspaper? Has the story been on other news sites?"
                  ]
                },
                "question": "Que disait le faux article ?",
                "options": [
                  "Que le zoo allait fermer",
                  "Que le zoo était gratuit",
                  "Qu’un nouveau zoo ouvrait",
                  "Qu’il y avait un incendie"
                ]
              },
              "answer": "Que le zoo allait fermer",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.uyrkr5ot02rjuk",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.efr.ex.uyrkr5ot02rjuk",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "I wish I ___ more free time.",
                "translation": "Si seulement j’avais plus de temps libre.",
                "options": [
                  "had",
                  "have",
                  "will have",
                  "having"
                ]
              },
              "answer": "had",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B2",
        "half": 1,
        "items": [
          {
            "sourceId": "efr.ex.iw5v43yh58quia",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.efr.ex.iw5v43yh58quia",
              "lessonId": null,
              "position": 19,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "She",
                  "turned",
                  "down",
                  "the",
                  "offer",
                  "because",
                  "of",
                  "the",
                  "hours"
                ],
                "translation": "Elle a refusé l’offre à cause des horaires."
              },
              "answer": "She turned down the offer because of the hours.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.l4rv9scfrplv6n",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.efr.ex.l4rv9scfrplv6n",
              "lessonId": null,
              "position": 20,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "efr.stim.b2-u6-sorry",
                  "document": "message",
                  "setting": "Un message d’excuses entre amis.",
                  "from": "Sara",
                  "to": "Max",
                  "lines": [
                    "Hi Max, I'm sorry I didn't reply. I wasn't angry with you. My first week at the new job was awful, and I was in a terrible mood.",
                    "Your joke was a bit much, but I know you didn’t mean it. I was being too sensitive.",
                    "I'm really grateful that you called last night. You always know how to cheer me up.",
                    "I promise I won't disappear like that again. I hate letting my friends down. Coffee on Saturday? Sara"
                  ]
                },
                "question": "Pourquoi Sara ne répondait-elle pas aux messages ?",
                "options": [
                  "Elle a eu une première semaine horrible au travail et elle était de très mauvaise humeur",
                  "Elle était fâchée contre Max",
                  "Elle avait perdu son téléphone",
                  "Elle était en voyage"
                ]
              },
              "answer": "Elle a eu une première semaine horrible au travail et elle était de très mauvaise humeur",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.h5yjdleazsx6j0",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.efr.ex.h5yjdleazsx6j0",
              "lessonId": null,
              "position": 21,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "This phone is twice as expensive ___ that one.",
                "translation": "Ce téléphone est deux fois plus cher que celui-là.",
                "options": [
                  "as",
                  "than",
                  "like",
                  "that"
                ]
              },
              "answer": "as",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      },
      {
        "level": "B2",
        "half": 2,
        "items": [
          {
            "sourceId": "efr.ex.wyj0xxhlx143ck",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.efr.ex.wyj0xxhlx143ck",
              "lessonId": null,
              "position": 22,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "She",
                  "suggested",
                  "checking",
                  "the",
                  "official",
                  "website"
                ],
                "translation": "Elle a suggéré de consulter le site officiel."
              },
              "answer": "She suggested checking the official website.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.azufz1sie31m9m",
            "dimension": "context",
            "unit": 11,
            "exercise": {
              "id": "placement.efr.ex.azufz1sie31m9m",
              "lessonId": null,
              "position": 23,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "efr.stim.b2-u11-story",
                  "document": "post",
                  "setting": "Le début d’une nouvelle.",
                  "title": "The Lighthouse — Chapter 1",
                  "lines": [
                    "Having missed the last train, Elena set off on foot along the dark coast road.",
                    "Never had she felt so alone. The wind was cold, and the only sound was the sea.",
                    "Walking past the old lighthouse, she noticed a light in the window. It had been empty for twenty years.",
                    "Hardly had she stopped when the door opened, and a voice called her name.",
                    "Little did she know that this night would change her life."
                  ]
                },
                "question": "Pourquoi Elena marchait-elle seule sur la route de la côte ?",
                "options": [
                  "Parce qu’elle avait raté le dernier train",
                  "Parce qu’elle voulait voir le phare",
                  "Parce qu’elle aimait marcher la nuit",
                  "Parce que quelqu’un l’attendait"
                ]
              },
              "answer": "Parce qu’elle avait raté le dernier train",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 60,
              "wordIds": []
            }
          },
          {
            "sourceId": "efr.ex.aog93km2kymjdw",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.efr.ex.aog93km2kymjdw",
              "lessonId": null,
              "position": 24,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Never ___ she felt so alone.",
                "translation": "Jamais elle ne s’était sentie aussi seule.",
                "options": [
                  "had",
                  "has",
                  "did",
                  "was"
                ]
              },
              "answer": "had",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          }
        ]
      }
    ]
  }
};
