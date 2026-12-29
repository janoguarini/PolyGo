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
              "acceptedAnswers": [
                "Next month we will see you."
              ],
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
              "acceptedAnswers": [
                "Every day I practice the piano."
              ],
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
              "acceptedAnswers": [
                "She turned the offer down because of the hours.",
                "Because of the hours she turned down the offer.",
                "Because of the hours she turned the offer down."
              ],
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
              "acceptedAnswers": [
                "En été la mer est belle.",
                "La mer en été est belle."
              ],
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
              "acceptedAnswers": [
                "On jouait dans le jardin d'habitude.",
                "On jouait d'habitude dans le jardin."
              ],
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
              "acceptedAnswers": [
                "Pour mon frère j'en prends deux."
              ],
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
              "acceptedAnswers": [
                "Le dimanche je continue à peindre."
              ],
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
              "acceptedAnswers": [
                "È festa il primo maggio."
              ],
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
              "acceptedAnswers": [
                "Giocavo sempre in piazza da bambino."
              ],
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
              "acceptedAnswers": [
                "Riposati e bevi molta acqua."
              ],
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
              "acceptedAnswers": [
                "Mi annoio troppo in palestra."
              ],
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
              "acceptedAnswers": [
                "Faz muito calor no Brasil em dezembro.",
                "No Brasil faz muito calor em dezembro.",
                "Em dezembro no Brasil faz muito calor.",
                "No Brasil em dezembro faz muito calor.",
                "Faz muito calor em dezembro no Brasil."
              ],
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
              "acceptedAnswers": [
                "Já marquei para amanhã uma consulta.",
                "Para amanhã já marquei uma consulta."
              ],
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
              "acceptedAnswers": [
                "Desenhar é o meu passatempo favorito."
              ],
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
              "acceptedAnswers": [
                "晚上我给你打电话。"
              ],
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
              "acceptedAnswers": [
                "Tengo fiebre y me duele la pierna."
              ],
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
              "acceptedAnswers": [
                "Correr en el parque es mi pasatiempo favorito."
              ],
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
              "acceptedAnswers": [
                "Esta noche te lo mando por mensaje.",
                "Te lo mando esta noche por mensaje."
              ],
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
              "acceptedAnswers": [
                "In the garden the children are laughing."
              ],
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
              "acceptedAnswers": [
                "Every day I practice the piano."
              ],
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
              "acceptedAnswers": [
                "She turned the offer down because of the hours.",
                "Because of the hours she turned down the offer.",
                "Because of the hours she turned the offer down."
              ],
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
              "acceptedAnswers": [
                "In the garden the children are laughing."
              ],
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
              "acceptedAnswers": [
                "Every day I practice the piano."
              ],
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
              "acceptedAnswers": [
                "She turned the offer down because of the hours.",
                "Because of the hours she turned down the offer.",
                "Because of the hours she turned the offer down."
              ],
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
              "acceptedAnswers": [
                "In the garden the children are laughing."
              ],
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
              "acceptedAnswers": [
                "Every day I practice the piano."
              ],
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
              "acceptedAnswers": [
                "She turned the offer down because of the hours.",
                "Because of the hours she turned down the offer.",
                "Because of the hours she turned the offer down."
              ],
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
  },
  "de-from-es": {
    "courseCode": "de-from-es",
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
            "sourceId": "de.ex.srfl8ghklqxvqk",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.de.ex.srfl8ghklqxvqk",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "¿Qué significa «wie alt bist du?»?",
              "payload": {
                "type": "translation_choice",
                "word": "wie alt bist du?",
                "options": [
                  "¿cuántos años tienes?",
                  "¿de dónde eres?",
                  "¿dónde vives?",
                  "¿tienes doce puntos?"
                ]
              },
              "answer": "¿cuántos años tienes?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "de.ex.qlm6au9zg9q528",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.de.ex.qlm6au9zg9q528",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Das Buch ist ___.",
                "translation": "El libro es grande.",
                "options": [
                  "groß",
                  "große",
                  "großes",
                  "klein"
                ]
              },
              "answer": "groß",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "de.ex.8e0m45sxe5ujx0",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.de.ex.8e0m45sxe5ujx0",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ich möchte ___.",
                "translation": "Quisiera pagar.",
                "options": [
                  "zahlen",
                  "essen",
                  "trinken"
                ]
              },
              "answer": "zahlen",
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
            "sourceId": "de.ex.lz1tesd68l3jsb",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.de.ex.lz1tesd68l3jsb",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ich nehme ___ Pullover.",
                "translation": "Me llevo el suéter.",
                "options": [
                  "den",
                  "der",
                  "die",
                  "das"
                ]
              },
              "answer": "den",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "de.ex.87loeld81j5p0n",
            "dimension": "sentences",
            "unit": 14,
            "exercise": {
              "id": "placement.de.ex.87loeld81j5p0n",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Das Buch ist ___ lang.",
                "translation": "El libro es bastante largo.",
                "options": [
                  "ziemlich",
                  "sehr",
                  "ein bisschen",
                  "nicht"
                ]
              },
              "answer": "ziemlich",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "de.ex.prblw529035z2s",
            "dimension": "structures",
            "unit": 16,
            "exercise": {
              "id": "placement.de.ex.prblw529035z2s",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Im",
                  "Herbst",
                  "ist",
                  "es",
                  "oft",
                  "bewölkt"
                ],
                "translation": "En otoño suele estar nublado."
              },
              "answer": "Im Herbst ist es oft bewölkt.",
              "acceptedAnswers": [
                "Es ist im Herbst oft bewölkt.",
                "Oft ist es im Herbst bewölkt."
              ],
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
            "sourceId": "de.ex.d732c9ithquaj5",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.de.ex.d732c9ithquaj5",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Letztes Jahr bin ich ins ___ gefahren.",
                "translation": "El año pasado viajé al extranjero.",
                "options": [
                  "Ausland",
                  "Reise",
                  "Koffer",
                  "Urlaub"
                ]
              },
              "answer": "Ausland",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "de.ex.t7gn0kqz0zwdxw",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.de.ex.t7gn0kqz0zwdxw",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Damals",
                  "waren",
                  "wir",
                  "sehr",
                  "glücklich"
                ],
                "translation": "En ese entonces éramos muy felices."
              },
              "answer": "Damals waren wir sehr glücklich.",
              "acceptedAnswers": [
                "Wir waren damals sehr glücklich."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "de.ex.wtydszv4f1kses",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.de.ex.wtydszv4f1kses",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "de.stim.a2-u6-einladung",
                  "document": "email",
                  "setting": "Sophie invita a sus amigos a su cumpleaños.",
                  "title": "Einladung",
                  "from": "Sophie",
                  "lines": [
                    "Hallo zusammen!",
                    "Am Samstag werde ich zwanzig! Ich lade euch zu meiner Feier ein.",
                    "Wir feiern um sieben Uhr im Garten.",
                    "Bitte bringt Saft oder Wasser mit. Keine Geschenke, bitte!",
                    "Ich hole euch um halb sieben am Bahnhof ab.",
                    "Bis Samstag! Sophie"
                  ]
                },
                "question": "¿Qué tienen que llevar los invitados?",
                "options": [
                  "Jugo o agua.",
                  "Un regalo.",
                  "Un pastel.",
                  "Nada."
                ]
              },
              "answer": "Jugo o agua.",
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
            "sourceId": "de.ex.8ro5oknd6gyif4",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.de.ex.8ro5oknd6gyif4",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Ich",
                  "arbeite",
                  "mehr",
                  "als",
                  "du"
                ],
                "translation": "Trabajo más que tú."
              },
              "answer": "Ich arbeite mehr als du.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "de.ex.kvg1q6r7mufp15",
            "dimension": "context",
            "unit": 11,
            "exercise": {
              "id": "placement.de.ex.kvg1q6r7mufp15",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "de.stim.a2-u11-nachbarn",
                  "document": "post",
                  "setting": "Sara escribe en una red social sobre sus vecinos y su novio.",
                  "from": "Sara",
                  "lines": [
                    "Ich wohne seit drei Jahren in Berlin.",
                    "Meine Nachbarn heißen Paul und Emma. Sie sind seit zehn Jahren verheiratet.",
                    "Sie streiten sich nie und sie kochen oft zusammen. Das ist schön!",
                    "Mein Freund Tom und ich streiten uns oft. Aber zusammen sind wir sehr glücklich!"
                  ]
                },
                "question": "¿Cómo es la relación de Paul y Emma?",
                "options": [
                  "Muy buena: nunca se pelean y cocinan juntos.",
                  "Se pelean a menudo.",
                  "Se casan este año.",
                  "No se conocen bien."
                ]
              },
              "answer": "Muy buena: nunca se pelean y cocinan juntos.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "de.ex.v3r42fwq2rx1zk",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.de.ex.v3r42fwq2rx1zk",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "An deiner Stelle ___ ich mit dem Chef sprechen.",
                "translation": "Yo en tu lugar hablaría con el jefe.",
                "options": [
                  "würde",
                  "werde",
                  "will",
                  "muss"
                ]
              },
              "answer": "würde",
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
            "sourceId": "de.ex.a7uvlmoqb01myo",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.de.ex.a7uvlmoqb01myo",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Wir",
                  "wandern",
                  "am",
                  "Samstag",
                  "gemeinsam",
                  "zum",
                  "See"
                ],
                "translation": "El sábado hacemos senderismo juntos hasta el lago."
              },
              "answer": "Wir wandern am Samstag gemeinsam zum See.",
              "acceptedAnswers": [
                "Am Samstag wandern wir gemeinsam zum See.",
                "Wir wandern gemeinsam am Samstag zum See.",
                "Gemeinsam wandern wir am Samstag zum See."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "de.ex.wq2jjfl57j7nq7",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.de.ex.wq2jjfl57j7nq7",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "de.stim.b1-u4-zuerich",
                  "document": "email",
                  "setting": "Laura le escribe a su amiga Hanna desde Friburgo para contarle un gran plan.",
                  "from": "Laura",
                  "to": "Hanna",
                  "lines": [
                    "Liebe Hanna,",
                    "ich habe vor, im Herbst nach Zürich auszuwandern!",
                    "Dort möchte ich selbstständig als Köchin arbeiten.",
                    "In der Schweiz verdient man mehr, aber das Leben ist auch teurer.",
                    "Wenn ich mehr Geld hätte, würde ich ein kleines Restaurant kaufen.",
                    "Seit einem Jahr spare ich jeden Monat.",
                    "Wenn du Lust hast, besuchst du mich im Winter, ja? Bis bald!"
                  ]
                },
                "question": "¿Qué tiene pensado hacer Laura en otoño?",
                "options": [
                  "Emigrar a Zúrich.",
                  "Visitar a Hanna.",
                  "Abrir un restaurante en Friburgo.",
                  "Dar la vuelta al mundo."
                ]
              },
              "answer": "Emigrar a Zúrich.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "de.ex.n47ghy84xkfj48",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.de.ex.n47ghy84xkfj48",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Weißt du, ___ der Kunde heute kommt?",
                "translation": "¿Sabes si el cliente viene hoy?",
                "options": [
                  "ob",
                  "dass",
                  "wenn",
                  "weil"
                ]
              },
              "answer": "ob",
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
            "sourceId": "de.ex.bcrcmde170ed3o",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.de.ex.bcrcmde170ed3o",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Ich",
                  "bin",
                  "nicht",
                  "von",
                  "meinem",
                  "Handy",
                  "abhängig"
                ],
                "translation": "No dependo de mi celular."
              },
              "answer": "Ich bin nicht von meinem Handy abhängig.",
              "acceptedAnswers": [
                "Von meinem Handy bin ich nicht abhängig."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "de.ex.r9z30jvs44mipm",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.de.ex.r9z30jvs44mipm",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "de.stim.b1-u10-schlagzeilen",
                  "document": "notice",
                  "setting": "Los titulares de la mañana en una app de noticias.",
                  "title": "Nachrichten am Morgen",
                  "lines": [
                    "Köln: Großes Fest im Park fand trotz Regen statt",
                    "München: Zug nach Wien kam drei Stunden zu spät",
                    "Hamburg: Polizei fand verlorenen Hund im Museum",
                    "Basel: Viele Leute kamen zur neuen Bäckerei am Rhein",
                    "Nachrichten am Handy: Junge Leute lesen oft nur die Schlagzeilen"
                  ]
                },
                "question": "¿Qué pasó en Colonia?",
                "options": [
                  "Hubo una gran fiesta en el parque, aunque llovió.",
                  "La fiesta no se hizo por la lluvia.",
                  "Un tren llegó tres horas tarde.",
                  "La policía encontró un perro en el parque."
                ]
              },
              "answer": "Hubo una gran fiesta en el parque, aunque llovió.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "de.ex.98k5tly82mnjxj",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.de.ex.98k5tly82mnjxj",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ es nicht besser, mit dem Zug zu fahren?",
                "translation": "¿No sería mejor ir en tren?",
                "options": [
                  "Wäre",
                  "Bin",
                  "Wird",
                  "Hätte"
                ]
              },
              "answer": "Wäre",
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
  "ja-from-es": {
    "courseCode": "ja-from-es",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Saludos y presentaciones",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "¿Qué estás haciendo?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Recuerdos de la infancia",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "ja.ex.efeh6meiq94b2y",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.ja.ex.efeh6meiq94b2y",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "¿Qué significa «なんさい»?",
              "payload": {
                "type": "translation_choice",
                "word": "なんさい",
                "options": [
                  "¿cuántos años?",
                  "¿de dónde?",
                  "mil",
                  "cien"
                ]
              },
              "answer": "¿cuántos años?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "ja.ex.sv8tkdwm8bvrwm",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.ja.ex.sv8tkdwm8bvrwm",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "あに ___ います。",
                "translation": "Tengo un hermano mayor.",
                "options": [
                  "が",
                  "と",
                  "の",
                  "か"
                ]
              },
              "answer": "が",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "ja.ex.03sceu823hhb2y",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.ja.ex.03sceu823hhb2y",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ 12時 に さかな を 食べます。",
                "translation": "Al mediodía, a las doce, como pescado.",
                "options": [
                  "ひる",
                  "よる",
                  "あさ",
                  "いま"
                ]
              },
              "answer": "ひる",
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
            "sourceId": "ja.ex.nsnhf5svu2ponv",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.ja.ex.nsnhf5svu2ponv",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "この ラーメン は ___ おいしくない です。",
                "translation": "Este ramen no es muy rico.",
                "options": [
                  "あまり",
                  "とても",
                  "でも",
                  "も"
                ]
              },
              "answer": "あまり",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "ja.ex.s1bl21z0p0g2qb",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.ja.ex.s1bl21z0p0g2qb",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "すみません、 どようび は ちょっと ___ です。",
                "translation": "Lo siento, el sábado estoy un poco ocupado.",
                "options": [
                  "いそがしい",
                  "ひま",
                  "いっしょに",
                  "しゅうまつ"
                ]
              },
              "answer": "いそがしい",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "ja.ex.kc10goadse06gu",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.ja.ex.kc10goadse06gu",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "えき",
                  "まで",
                  "どうやって",
                  "行きます",
                  "か"
                ],
                "translation": "¿Cómo llego hasta la estación?"
              },
              "answer": "えき まで どうやって 行きます か",
              "acceptedAnswers": [
                "どうやって えき まで 行きます か"
              ],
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
            "sourceId": "ja.ex.lncjyucpdp48wk",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.ja.ex.lncjyucpdp48wk",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "ここ で たばこ は ___ です。",
                "translation": "Aquí no se permiten cigarrillos.",
                "options": [
                  "だめ",
                  "すき",
                  "しずか",
                  "ゆうめい"
                ]
              },
              "answer": "だめ",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "ja.ex.i4ruoy63o54jx8",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.ja.ex.i4ruoy63o54jx8",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "おてら",
                  "に",
                  "2かい",
                  "行きました"
                ],
                "translation": "Fui dos veces al templo."
              },
              "answer": "おてら に 2かい 行きました",
              "acceptedAnswers": [
                "2かい おてら に 行きました"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ja.ex.fuvxb3pe3jrmph",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.ja.ex.fuvxb3pe3jrmph",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ja.stim.a2-u5-heya",
                  "document": "message",
                  "setting": "ルイス busca dónde vivir y le escribe a アナ sobre los cuartos que vio.",
                  "from": "ルイス",
                  "to": "アナ",
                  "lines": [
                    "アナ さん、きょう へや を 見ました。",
                    "えき の ちかく の へや は せまい です。",
                    "こうえん の となり の へや は ひろくて しずか です。でも えき から とおい です。",
                    "まち の なか の へや が いちばん たかい です。",
                    "わたし は こうえん の となり の へや が いちばん すき です。"
                  ]
                },
                "question": "¿Cómo es el cuarto cerca de la estación?",
                "options": [
                  "Es estrecho.",
                  "Es amplio y tranquilo.",
                  "Es el más caro.",
                  "Está lejos de la estación."
                ]
              },
              "answer": "Es estrecho.",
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
            "sourceId": "ja.ex.95o2plxrlig7tz",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.ja.ex.95o2plxrlig7tz",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "デザート",
                  "を",
                  "ふたつ",
                  "おねがいします"
                ],
                "translation": "Dos postres, por favor."
              },
              "answer": "デザート を ふたつ おねがいします",
              "acceptedAnswers": [
                "ふたつ デザート を おねがいします"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ja.ex.qi9qsibjadx7cw",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.ja.ex.qi9qsibjadx7cw",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ja.stim.a2-u10-kuruma",
                  "document": "post",
                  "setting": "Yui cuenta en una red social qué opina del auto y de la bicicleta.",
                  "from": "ゆい",
                  "lines": [
                    "わたし の まち は えき から とおい です。",
                    "バス も あまり 来ない ので、 くるま が ひつよう です。",
                    "でも、 ともだち の けんた さん は くるま に はんたい です。",
                    "けんた さん は じてんしゃ の ほう が いい と おもって います。",
                    "でも、 ふゆ は さむい ので、 わたし は じてんしゃ に はんたい です。",
                    "どう おもいます か？"
                  ]
                },
                "question": "¿Por qué Yui necesita un auto?",
                "options": [
                  "Porque la estación está lejos y casi no pasan autobuses.",
                  "Porque los trenes son caros.",
                  "Porque trabaja en otra ciudad.",
                  "Porque no le gusta caminar."
                ]
              },
              "answer": "Porque la estación está lejos y casi no pasan autobuses.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "ja.ex.78rm7cdu41j83c",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.ja.ex.78rm7cdu41j83c",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "いっしょに 行きません か？ — すみません、 あした は ___…",
                "translation": "¿Vamos juntos? — Lo siento, mañana es un poco…",
                "options": [
                  "ちょっと",
                  "とても",
                  "よく",
                  "いつも"
                ]
              },
              "answer": "ちょっと",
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
            "sourceId": "ja.ex.omumnnz0r25u8k",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.ja.ex.omumnnz0r25u8k",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "すこしずつ",
                  "日本語",
                  "が",
                  "はなせる",
                  "よう",
                  "に",
                  "なりました"
                ],
                "translation": "Poco a poco llegué a poder hablar japonés."
              },
              "answer": "すこしずつ 日本語 が はなせる よう に なりました",
              "acceptedAnswers": [
                "日本語 が すこしずつ はなせる よう に なりました"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ja.ex.c8y3b0a1nkolnx",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.ja.ex.c8y3b0a1nkolnx",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ja.stim.b1-u4-shutchou",
                  "document": "schedule",
                  "setting": "Luis anota en su agenda un viaje de trabajo a Fukuoka.",
                  "title": "しゅっちょう の よてい",
                  "lines": [
                    "げつようび、 あさ 8時 の ひこうき で 福岡 へ 行きます。",
                    "2時 から おきゃくさん の かいしゃ で 会議 が あります。",
                    "よる は おきゃくさん と いっしょに ごはん を 食べます。",
                    "かようび、 10時 に 東京 に かえります。",
                    "かえった あと で、 じょうし に しゅっちょう の ほうこく を しなければ なりません。",
                    "しゅっちょう の しりょう は すいようび まで に だします。"
                  ]
                },
                "question": "¿Cómo viaja Luis a Fukuoka?",
                "options": [
                  "En avión, el lunes a las ocho de la mañana.",
                  "En tren, el lunes por la tarde.",
                  "En avión, el martes a las diez.",
                  "En autobús, el lunes de noche."
                ]
              },
              "answer": "En avión, el lunes a las ocho de la mañana.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "ja.ex.ll65yiztkv74d8",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.ja.ex.ll65yiztkv74d8",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "はやく よやく ___ よかった。 もう きっぷ が ありません。",
                "translation": "Debería haber reservado antes. Ya no quedan boletos.",
                "options": [
                  "すれば",
                  "しなければ",
                  "して",
                  "しよう"
                ]
              },
              "answer": "すれば",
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
            "sourceId": "ja.ex.wq450garp5jwex",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.ja.ex.wq450garp5jwex",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordena las palabras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "インターネット",
                  "で",
                  "けんさく",
                  "しました"
                ],
                "translation": "Lo busqué en internet."
              },
              "answer": "インターネット で けんさく しました",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ja.ex.15pabgtgghk2vb",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.ja.ex.15pabgtgghk2vb",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lee y responde",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ja.stim.b1-u10-nikki",
                  "document": "post",
                  "setting": "Ayaka cuenta en una red social un día complicado.",
                  "from": "あやか",
                  "lines": [
                    "きょう は ほんとうに こまりました。",
                    "あさ、 でんしゃ の なか で スマホ を なくして しまいました。",
                    "えき で きいても、 ありませんでした。",
                    "もう ない かもしれない と おもって、 なみだ が でそう でした。",
                    "でも、 よる けいさつ から でんわ が ありました。",
                    "スマホ は つぎ の えき に あった そう です。",
                    "ほんとうに ほっと しました。"
                  ]
                },
                "question": "¿Qué le pasó a Ayaka por la mañana?",
                "options": [
                  "Perdió el celular en el tren.",
                  "Se olvidó el celular en casa.",
                  "Llegó tarde a la estación.",
                  "Se peleó con un amigo en el tren."
                ]
              },
              "answer": "Perdió el celular en el tren.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "ja.ex.0vga4to5lkv2jd",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.ja.ex.0vga4to5lkv2jd",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "ふたつ の みせ を ___、 やすい ほう で かいました。",
                "translation": "Comparé las dos tiendas y compré en la más barata.",
                "options": [
                  "くらべて",
                  "くらべる",
                  "くらべた",
                  "くらべ"
                ]
              },
              "answer": "くらべて",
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
  "fr-from-en": {
    "courseCode": "fr-from-en",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Greetings and introductions",
        "units": 17
      },
      {
        "level": "A2",
        "firstUnitTitle": "What did you do last weekend?",
        "units": 13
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
            "sourceId": "fre.ex.qyfg12m4o7bv30",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.fre.ex.qyfg12m4o7bv30",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "What does “douze” mean?",
              "payload": {
                "type": "translation_choice",
                "word": "douze",
                "options": [
                  "twelve",
                  "two",
                  "eleven",
                  "twenty"
                ]
              },
              "answer": "twelve",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "fre.ex.3pb83c5ditw9z8",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.fre.ex.3pb83c5ditw9z8",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Qu'est-ce que c'est? — ___ un téléphone.",
                "translation": "What's this? — It's a phone.",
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
            "sourceId": "fre.ex.5qvr67ertbpyb2",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.fre.ex.5qvr67ertbpyb2",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Une bouteille de ___, s'il vous plaît.",
                "translation": "A bottle of wine, please.",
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
            "sourceId": "fre.ex.9clcj59ss89ljg",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.fre.ex.9clcj59ss89ljg",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Tu as ___ de frères?",
                "translation": "How many brothers do you have?",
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
            "sourceId": "fre.ex.a6klqg7cut88a9",
            "dimension": "sentences",
            "unit": 15,
            "exercise": {
              "id": "placement.fre.ex.a6klqg7cut88a9",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Le 21 ___, c'est la Fête de la musique.",
                "translation": "June 21st is the Fête de la musique.",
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
            "sourceId": "fre.ex.psh8e0yndzuc19",
            "dimension": "structures",
            "unit": 16,
            "exercise": {
              "id": "placement.fre.ex.psh8e0yndzuc19",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "The sea is beautiful in summer."
              },
              "answer": "La mer est belle en été.",
              "acceptedAnswers": [
                "En été la mer est belle.",
                "La mer en été est belle."
              ],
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
            "sourceId": "fre.ex.yz9qtfix90y1sx",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.fre.ex.yz9qtfix90y1sx",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Le train est arrivé ___.",
                "translation": "The train arrived on time.",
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
            "sourceId": "fre.ex.94shz7y3w60g2e",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.fre.ex.94shz7y3w60g2e",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "We usually played in the garden."
              },
              "answer": "D'habitude on jouait dans le jardin.",
              "acceptedAnswers": [
                "On jouait dans le jardin d'habitude.",
                "On jouait d'habitude dans le jardin."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "fre.ex.h2kx7c5xhtba6p",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.fre.ex.h2kx7c5xhtba6p",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "fre.stim.a2-u6-invitation",
                  "document": "message",
                  "setting": "Chloé writes to her friends on Thursday.",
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
                "question": "When is Chloé's party?",
                "options": [
                  "On Saturday at eight, in two days.",
                  "On Thursday night.",
                  "In two weeks.",
                  "On Sunday afternoon."
                ]
              },
              "answer": "On Saturday at eight, in two days.",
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
            "sourceId": "fre.ex.qh14lv34jgre7x",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.fre.ex.qh14lv34jgre7x",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "I'll take two for my brother."
              },
              "answer": "J'en prends deux pour mon frère.",
              "acceptedAnswers": [
                "Pour mon frère j'en prends deux."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "fre.ex.k3250trhbhs5ja",
            "dimension": "context",
            "unit": 11,
            "exercise": {
              "id": "placement.fre.ex.k3250trhbhs5ja",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "fre.stim.a2-u11-post",
                  "document": "post",
                  "setting": "Camille posts about her weekends on social media.",
                  "from": "Camille",
                  "lines": [
                    "Le samedi, je vais à la plage avec ma copine Julie, qui habite à Nice.",
                    "On y va en bus.",
                    "Le soir, on regarde parfois un film qu'on aime.",
                    "Le dimanche, je me réveille tard et je vais chez mes parents.",
                    "J'y vais à vélo: ils n'habitent pas loin."
                  ]
                },
                "question": "Where does Julie live?",
                "options": [
                  "In Nice.",
                  "In Lyon.",
                  "With Camille.",
                  "Near Camille's parents."
                ]
              },
              "answer": "In Nice.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "fre.ex.3rfqbkubg3t8gk",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.fre.ex.3rfqbkubg3t8gk",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Hugo ___ qu'il est malade.",
                "translation": "Hugo says he's sick.",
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
            "sourceId": "fre.ex.59eulnyj609byw",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.fre.ex.59eulnyj609byw",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "I still paint on Sundays."
              },
              "answer": "Je continue à peindre le dimanche.",
              "acceptedAnswers": [
                "Le dimanche je continue à peindre."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "fre.ex.wao92zw9yblxrn",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.fre.ex.wao92zw9yblxrn",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "fre.stim.b1-u6-cinq-choses",
                  "document": "post",
                  "setting": "A travel blogger gives tips for visiting France.",
                  "title": "Cinq choses à ne pas faire en France",
                  "lines": [
                    "N'entre pas dans un magasin sans dire bonjour: pour les Français, c'est très impoli.",
                    "Ne fais pas la bise à ton patron le premier jour: dis bonjour, c'est plus poli.",
                    "Au restaurant, ne pars pas après le dessert: prends un café et parle avec tes amis.",
                    "Le dimanche, beaucoup de magasins sont fermés: fais tes courses le samedi.",
                    "Le lundi, beaucoup de musées sont fermés: regarde en ligne avant d'y aller."
                  ]
                },
                "question": "According to the post, what shouldn't you do when you walk into a store?",
                "options": [
                  "Walk in without saying bonjour.",
                  "Speak English.",
                  "Pay by card.",
                  "Walk in with a suitcase."
                ]
              },
              "answer": "Walk in without saying bonjour.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "fre.ex.s69pbuosn3gh96",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.fre.ex.s69pbuosn3gh96",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Il faut que tu ___ une lettre en anglais.",
                "translation": "You need to write a letter in English.",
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
            "sourceId": "fre.ex.vjhgvpi67cxu23",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.fre.ex.vjhgvpi67cxu23",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Je",
                  "le",
                  "lui",
                  "envoie",
                  "demain"
                ],
                "translation": "I'm sending it to him tomorrow."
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
            "sourceId": "fre.ex.ynbt7vxvj5s4pa",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.fre.ex.ynbt7vxvj5s4pa",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "fre.stim.b1-u10-titres",
                  "document": "notice",
                  "setting": "The morning headlines in a news app.",
                  "title": "Les informations du jour",
                  "lines": [
                    "Bretagne: une tempête arrive sur la côte cette nuit",
                    "Lyon: incendie dans une usine, personne n'est blessé",
                    "Le gouvernement annonce des trains moins chers",
                    "Foot: Marseille gagne à Paris",
                    "Météo: il fera très chaud demain à Nice"
                  ]
                },
                "question": "What will the weather be like in Nice tomorrow?",
                "options": [
                  "It's going to be very hot.",
                  "It's going to rain.",
                  "There's going to be a storm.",
                  "It's going to be cold."
                ]
              },
              "answer": "It's going to be very hot.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "fre.ex.4i33xzs41d5qip",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.fre.ex.4i33xzs41d5qip",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Tu m'as ___: maintenant, je suis d'accord avec toi.",
                "translation": "You convinced me: now I agree with you.",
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
  "pt-from-en": {
    "courseCode": "pt-from-en",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Greetings and introductions",
        "units": 16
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
            "sourceId": "pte.ex.bqr1i80pmo0y04",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.pte.ex.bqr1i80pmo0y04",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "What does “anos” mean?",
              "payload": {
                "type": "translation_choice",
                "word": "anos",
                "options": [
                  "years",
                  "I have",
                  "twenty",
                  "nine"
                ]
              },
              "answer": "years",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "pte.ex.155q5729ude0cq",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.pte.ex.155q5729ude0cq",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "A caneta é ___.",
                "translation": "The pen is red.",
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
            "sourceId": "pte.ex.k64yjwnyaykv53",
            "dimension": "sentences",
            "unit": 8,
            "exercise": {
              "id": "placement.pte.ex.k64yjwnyaykv53",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Almoço e ___ trabalho.",
                "translation": "I have lunch and then I work.",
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
            "sourceId": "pte.ex.duuq7cu056kbyq",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.pte.ex.duuq7cu056kbyq",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Hoje eu não ___, amanhã sim.",
                "translation": "I can't today, but tomorrow I can.",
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
            "sourceId": "pte.ex.ho8ygkevau5b2q",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.pte.ex.ho8ygkevau5b2q",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ela trabalha em um ___ no centro.",
                "translation": "She works in an office downtown.",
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
            "sourceId": "pte.ex.tlalpj1anc8p3n",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.pte.ex.tlalpj1anc8p3n",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "In December it's very hot in Brazil."
              },
              "answer": "Em dezembro faz muito calor no Brasil.",
              "acceptedAnswers": [
                "Faz muito calor no Brasil em dezembro.",
                "No Brasil faz muito calor em dezembro.",
                "Em dezembro no Brasil faz muito calor.",
                "No Brasil em dezembro faz muito calor.",
                "Faz muito calor em dezembro no Brasil."
              ],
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
            "sourceId": "pte.ex.ib7ctm5dzil9dn",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.pte.ex.ib7ctm5dzil9dn",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "A ___ foi longa, mas legal.",
                "translation": "The trip was long, but nice.",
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
            "sourceId": "pte.ex.r3gf09hdf5z7dd",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.pte.ex.r3gf09hdf5z7dd",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "My grandfather lived on a farm."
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
            "sourceId": "pte.ex.f333b1834edlk8",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.pte.ex.f333b1834edlk8",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "pte.stim.a2-u5-praia",
                  "document": "post",
                  "setting": "A girl tells about something that happened to her at the beach.",
                  "from": "Júlia",
                  "title": "Que dia!",
                  "lines": [
                    "Vocês não vão acreditar no que aconteceu ontem!",
                    "Primeiro, a gente estava tomando sol na praia de Copacabana.",
                    "De repente, um cachorro pegou a minha sandália e saiu correndo.",
                    "Enquanto todo mundo ria, eu corria atrás dele. No final, o dono devolveu a sandália."
                  ]
                },
                "question": "What were they doing at the beach?",
                "options": [
                  "They were sunbathing",
                  "They were playing soccer",
                  "They were swimming",
                  "They were eating"
                ]
              },
              "answer": "They were sunbathing",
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
            "sourceId": "pte.ex.6f8fjs9644q5jr",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.pte.ex.6f8fjs9644q5jr",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "I already made an appointment for tomorrow."
              },
              "answer": "Já marquei uma consulta para amanhã.",
              "acceptedAnswers": [
                "Já marquei para amanhã uma consulta.",
                "Para amanhã já marquei uma consulta."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "pte.ex.hnhqmtpb60mkde",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.pte.ex.hnhqmtpb60mkde",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "pte.stim.a2-u10-app",
                  "document": "notice",
                  "setting": "Instructions for using a library app.",
                  "title": "Aplicativo da biblioteca",
                  "lines": [
                    "Baixe o aplicativo da Biblioteca Municipal.",
                    "Crie uma conta com o seu e-mail e escolha uma senha.",
                    "Não compartilhe a sua senha com ninguém.",
                    "Para apagar a sua conta, fale com a biblioteca."
                  ]
                },
                "question": "What do you have to do first?",
                "options": [
                  "Download the library's app",
                  "Go to the library",
                  "Send an email",
                  "Delete the account"
                ]
              },
              "answer": "Download the library's app",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "pte.ex.prmwztsya518ci",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.pte.ex.prmwztsya518ci",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ela ___ sente cansada hoje.",
                "translation": "She feels tired today.",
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
            "sourceId": "pte.ex.lawac5alvwi2r1",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.pte.ex.lawac5alvwi2r1",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "My favorite hobby is drawing."
              },
              "answer": "O meu passatempo favorito é desenhar.",
              "acceptedAnswers": [
                "Desenhar é o meu passatempo favorito."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "pte.ex.plqiq40jfgrv02",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.pte.ex.plqiq40jfgrv02",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "pte.stim.b1-u4-daqui",
                  "document": "post",
                  "setting": "Gabi posts on social media how she imagines her life five years from now.",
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
                "question": "What will Gabi do when she has money?",
                "options": [
                  "Visit the Chapada Diamantina",
                  "Buy a car",
                  "Move to Belém",
                  "Stop working"
                ]
              },
              "answer": "Visit the Chapada Diamantina",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "pte.ex.yupquiq1r4p225",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.pte.ex.yupquiq1r4p225",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "É importante que você ___ a carta antes do prazo.",
                "translation": "It's important that you send the letter before the deadline.",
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
            "sourceId": "pte.ex.rjuyhm1vv48w1d",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.pte.ex.rjuyhm1vv48w1d",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "I'm looking for a device that has a good battery."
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
            "sourceId": "pte.ex.icu5wsgocpn1f2",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.pte.ex.icu5wsgocpn1f2",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "pte.stim.b1-u10-manchetes",
                  "document": "post",
                  "setting": "Today's headlines on a news website.",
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
                "question": "Why are fifty families out of their homes in Recife?",
                "options": [
                  "Because of a storm",
                  "Because of a fire",
                  "Because of a soccer game",
                  "Because of a party"
                ]
              },
              "answer": "Because of a storm",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "pte.ex.t45j41xjq94jj3",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.pte.ex.t45j41xjq94jj3",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Eu ___ ao cinema hoje, mas estou muito cansado.",
                "translation": "I would go to the movies today, but I'm really tired.",
                "options": [
                  "iria",
                  "fui",
                  "vai"
                ]
              },
              "answer": "iria",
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
  "it-from-en": {
    "courseCode": "it-from-en",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Greetings and introductions",
        "units": 16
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
            "sourceId": "ite.ex.9jh84jmn2zd3aq",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.ite.ex.9jh84jmn2zd3aq",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "What does “hai” mean?",
              "payload": {
                "type": "translation_choice",
                "word": "hai",
                "options": [
                  "you have",
                  "I have",
                  "he/she has",
                  "you are"
                ]
              },
              "answer": "you have",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "ite.ex.sugy6f509tpef2",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.ite.ex.sugy6f509tpef2",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "La penna è ___.",
                "translation": "The pen is red.",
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
            "sourceId": "ite.ex.fxwd996unqivo2",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.ite.ex.fxwd996unqivo2",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Un ___, per favore.",
                "translation": "A tea, please.",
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
            "sourceId": "ite.ex.3dq62w16wvmesr",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.ite.ex.3dq62w16wvmesr",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Oggi non ___, domani sì.",
                "translation": "I can't today, but I can tomorrow.",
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
            "sourceId": "ite.ex.xf389qlmu5ylxi",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.ite.ex.xf389qlmu5ylxi",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Mio fratello è ___ in un negozio.",
                "translation": "My brother is a sales clerk in a store.",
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
            "sourceId": "ite.ex.5pfheo4rvx29tl",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.ite.ex.5pfheo4rvx29tl",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Il",
                  "primo",
                  "maggio",
                  "è",
                  "festa"
                ],
                "translation": "May 1 is a holiday."
              },
              "answer": "Il primo maggio è festa.",
              "acceptedAnswers": [
                "È festa il primo maggio."
              ],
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
            "sourceId": "ite.ex.sr8svz99td9201",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.ite.ex.sr8svz99td9201",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Sono ___ sul treno a Milano.",
                "translation": "I got on the train in Milan.",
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
            "sourceId": "ite.ex.g6pza0qasojrsy",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.ite.ex.g6pza0qasojrsy",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "As a kid, I always played in the square."
              },
              "answer": "Da bambino giocavo sempre in piazza.",
              "acceptedAnswers": [
                "Giocavo sempre in piazza da bambino."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ite.ex.qyou18qrk8kw6t",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.ite.ex.qyou18qrk8kw6t",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ite.stim.a2-u5-imbarazzo",
                  "document": "post",
                  "setting": "Giorgio posts about an awkward moment on social media.",
                  "from": "Giorgio",
                  "title": "Che figura!",
                  "lines": [
                    "Ieri mattina pioveva e io ero in ritardo.",
                    "Mentre correvo verso l’ufficio, sono caduto davanti a tutti i colleghi!",
                    "Ero così imbarazzato… Ma un collega mi ha aiutato e poi abbiamo riso insieme."
                  ]
                },
                "question": "What happened to Giorgio?",
                "options": [
                  "He fell in front of his coworkers",
                  "He was late and got told off",
                  "He lost his wallet",
                  "He got soaked in the rain"
                ]
              },
              "answer": "He fell in front of his coworkers",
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
            "sourceId": "ite.ex.g7s36sp1sdma3t",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.ite.ex.g7s36sp1sdma3t",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Bevi",
                  "molta",
                  "acqua",
                  "e",
                  "riposati"
                ],
                "translation": "Drink lots of water and rest. (informal)"
              },
              "answer": "Bevi molta acqua e riposati.",
              "acceptedAnswers": [
                "Riposati e bevi molta acqua."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ite.ex.lrir0w5kk9474n",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.ite.ex.lrir0w5kk9474n",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ite.stim.a2-u10-chat",
                  "document": "message",
                  "setting": "The family group chat, on Grandma's birthday.",
                  "title": "Famiglia ❤️",
                  "lines": [
                    "Mamma: Avete scritto alla nonna per il suo compleanno?",
                    "Paolo: Sì, le ho mandato un messaggio stamattina.",
                    "Anna: Io la chiamo stasera, con una videochiamata!",
                    "Mamma: Bravi! E al nonno? Gli scrivete anche voi?"
                  ]
                },
                "question": "What did Paolo do for Grandma's birthday?",
                "options": [
                  "He sent her a message in the morning",
                  "He called her on the phone",
                  "He did a video call with her",
                  "Nothing yet"
                ]
              },
              "answer": "He sent her a message in the morning",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "ite.ex.ekulm8yult4bdh",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.ite.ex.ekulm8yult4bdh",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Vai in palestra? — Sì, ___ vado ogni giorno.",
                "translation": "Do you go to the gym? — Yes, I go every day.",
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
            "sourceId": "ite.ex.m3abifjvnip5pz",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.ite.ex.m3abifjvnip5pz",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "In",
                  "palestra",
                  "mi",
                  "annoio",
                  "troppo"
                ],
                "translation": "I get way too bored at the gym."
              },
              "answer": "In palestra mi annoio troppo.",
              "acceptedAnswers": [
                "Mi annoio troppo in palestra."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ite.ex.p3hvllairsqbds",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.ite.ex.p3hvllairsqbds",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ite.stim.b1-u4-sogni",
                  "document": "post",
                  "setting": "Giorgia, a young woman from Bologna, posts her plans for the next few years.",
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
                "question": "Besides the restaurant, what would Giorgia like to do in the future?",
                "options": [
                  "Write a cookbook",
                  "Open a cooking school",
                  "Move to another city",
                  "Work in a hotel"
                ]
              },
              "answer": "Write a cookbook",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "ite.ex.j5u6247kceo5oq",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.ite.ex.j5u6247kceo5oq",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ signora, Le scrivo per candidarmi.",
                "translation": "Dear Madam, I'm writing to apply.",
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
            "sourceId": "ite.ex.5qg4kw0416spa4",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.ite.ex.5qg4kw0416spa4",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "This is the person I talk to every day."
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
            "sourceId": "ite.ex.if8jkqmp7qu1nn",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.ite.ex.if8jkqmp7qu1nn",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ite.stim.b1-u10-titoli",
                  "document": "notice",
                  "setting": "The front page of an online newspaper shows the day's headlines.",
                  "title": "I titoli di oggi",
                  "lines": [
                    "Alluvione in Romagna: il governo annuncia aiuti per le famiglie.",
                    "Milano: da lunedì i biglietti dell’autobus costano di più.",
                    "Calcio: il Napoli vince a Torino e resta primo.",
                    "Meteo: secondo gli esperti, nel fine settimana arriva il caldo.",
                    "Cultura: a Venezia apre una mostra su Tiziano."
                  ]
                },
                "question": "What's changing in Milan starting Monday?",
                "options": [
                  "Bus tickets cost more",
                  "Buses are free",
                  "A new exhibition opens",
                  "There are downpours all weekend"
                ]
              },
              "answer": "Bus tickets cost more",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "ite.ex.x5t89wpc3i2yte",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.ite.ex.x5t89wpc3i2yte",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Non mi fido ___ lui.",
                "translation": "I don't trust him.",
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
  "zh-from-en": {
    "courseCode": "zh-from-en",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Tones and greetings",
        "units": 16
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
            "sourceId": "zhe.ex.kcflcnrdw5z32f",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.zhe.ex.kcflcnrdw5z32f",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "What does “今年” mean?",
              "payload": {
                "type": "translation_choice",
                "word": "今年",
                "options": [
                  "this year",
                  "years old",
                  "how many?",
                  "ten"
                ]
              },
              "answer": "this year",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhe.ex.q00opg565c7cnf",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.zhe.ex.q00opg565c7cnf",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "这是___的电脑？",
                "translation": "Whose computer is this?",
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
            "sourceId": "zhe.ex.1c8mumy5ohm5rh",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.zhe.ex.1c8mumy5ohm5rh",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "这个苹果很___。",
                "translation": "This apple is very tasty.",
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
            "sourceId": "zhe.ex.la1ue3783eypqh",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zhe.ex.la1ue3783eypqh",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "她___漂亮。",
                "translation": "She's very pretty.",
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
            "sourceId": "zhe.ex.2k7ol47ojxx8b1",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.zhe.ex.2k7ol47ojxx8b1",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "她是我的___，我们都是大学生。",
                "translation": "She's my classmate; we're both college students.",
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
            "sourceId": "zhe.ex.iydtwwo7hdvikl",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.zhe.ex.iydtwwo7hdvikl",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "My birthday is May 8."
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
            "sourceId": "zhe.ex.819escn0b5jvlj",
            "dimension": "sentences",
            "unit": 3,
            "exercise": {
              "id": "placement.zhe.ex.819escn0b5jvlj",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "我不能吃___的。",
                "translation": "I can't eat spicy food.",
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
            "sourceId": "zhe.ex.8emi1wmfc51cc3",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.zhe.ex.8emi1wmfc51cc3",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "我",
                  "晚上",
                  "给",
                  "你",
                  "打电话"
                ],
                "translation": "I'll call you tonight."
              },
              "answer": "我晚上给你打电话。",
              "acceptedAnswers": [
                "晚上我给你打电话。"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhe.ex.7va15p876gbevs",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.zhe.ex.7va15p876gbevs",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhe.stim.a2-u5-qingjia",
                  "document": "message",
                  "setting": "Anna writes to her teacher.",
                  "from": "安娜",
                  "to": "陈老师",
                  "lines": [
                    "陈老师，您好！",
                    "我生病了，发烧，今天不能来学校。",
                    "对不起！"
                  ]
                },
                "question": "Why isn't Anna going to school?",
                "options": [
                  "She got sick and has a fever",
                  "Her stomach hurts",
                  "She has to work",
                  "She overslept"
                ]
              },
              "answer": "She got sick and has a fever",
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
            "sourceId": "zhe.ex.2icbyyobtb8o9p",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.zhe.ex.2icbyyobtb8o9p",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "I sent you the photos."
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
            "sourceId": "zhe.ex.6lkmpmfg9837cl",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.zhe.ex.6lkmpmfg9837cl",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhe.stim.a2-u10-jiehun",
                  "document": "post",
                  "setting": "Wang Ming shares some family news.",
                  "from": "王明",
                  "lines": [
                    "我姐姐下个月结婚！",
                    "她的男朋友是我们的邻居。",
                    "他们是小的时候认识的。",
                    "我们都很高兴！"
                  ]
                },
                "question": "Who's getting married next month?",
                "options": [
                  "Wang Ming's older sister",
                  "Wang Ming",
                  "Wang Ming's neighbor",
                  "Wang Ming's brother"
                ]
              },
              "answer": "Wang Ming's older sister",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhe.ex.ycenzps9tbagth",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zhe.ex.ycenzps9tbagth",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "先写作业，___玩游戏。",
                "translation": "First do your homework, then play.",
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
            "sourceId": "zhe.ex.roo05es3fw3qoi",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.zhe.ex.roo05es3fw3qoi",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "Grandma goes square dancing every evening."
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
            "sourceId": "zhe.ex.xive92098n86z8",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.zhe.ex.xive92098n86z8",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhe.stim.b1-u4-xinnian",
                  "document": "post",
                  "setting": "Mark posts his New Year's resolutions.",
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
                "question": "Why does Mark want to study Chinese hard?",
                "options": [
                  "To go study in China",
                  "To work at a café",
                  "To move to Shenzhen",
                  "To read the newspaper"
                ]
              },
              "answer": "To go study in China",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhe.ex.83j4duo7uz6o85",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.zhe.ex.83j4duo7uz6o85",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "___的张经理：您好！",
                "translation": "Dear Manager Zhang: Hello!",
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
            "sourceId": "zhe.ex.ck9ut0v06u0l7k",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.zhe.ex.ck9ut0v06u0l7k",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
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
                "translation": "The phone's battery died."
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
            "sourceId": "zhe.ex.nj5d07yhrbhe9f",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.zhe.ex.nj5d07yhrbhe9f",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhe.stim.b1-u10-kaihui",
                  "document": "message",
                  "setting": "Lin Xiaoyu sums up for her classmates what the teacher said at the meeting.",
                  "from": "林小雨",
                  "lines": [
                    "大家好！今天开会的时候，陈老师说下个星期一要考试。",
                    "他告诉我们，考试以前要多看书。",
                    "老师问大家有没有问题。",
                    "他还让我们星期五以前把作业发给他。",
                    "听说这次考试是一个小时。"
                  ]
                },
                "question": "What did Mr. Chen ask them to do?",
                "options": [
                  "Send him the homework before Friday",
                  "Come in on Saturday",
                  "Read the newspaper",
                  "Not ask questions"
                ]
              },
              "answer": "Send him the homework before Friday",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhe.ex.0skl5oj86h0jwv",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zhe.ex.0skl5oj86h0jwv",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "他太忙了，___早饭都没吃。",
                "translation": "He was so busy he didn't even have breakfast.",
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
      "今年": "jīnnián",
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
  "de-from-en": {
    "courseCode": "de-from-en",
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
        "units": 13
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
            "sourceId": "dee.ex.k0puhp3410m4st",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.dee.ex.k0puhp3410m4st",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "What does “wie alt bist du?” mean?",
              "payload": {
                "type": "translation_choice",
                "word": "wie alt bist du?",
                "options": [
                  "how old are you?",
                  "where are you from?",
                  "where do you live?",
                  "do you have twelve points?"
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
            "sourceId": "dee.ex.x83wae3vc4w5sz",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.dee.ex.x83wae3vc4w5sz",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Das Buch ist ___.",
                "translation": "The book is big.",
                "options": [
                  "groß",
                  "große",
                  "großes",
                  "klein"
                ]
              },
              "answer": "groß",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "dee.ex.smgg2cj3le42gz",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.dee.ex.smgg2cj3le42gz",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ich möchte ___.",
                "translation": "I'd like to pay.",
                "options": [
                  "zahlen",
                  "essen",
                  "trinken"
                ]
              },
              "answer": "zahlen",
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
            "sourceId": "dee.ex.62ew5i86zr9nly",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.dee.ex.62ew5i86zr9nly",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ich nehme ___ Pullover.",
                "translation": "I'll take the sweater.",
                "options": [
                  "den",
                  "der",
                  "die",
                  "das"
                ]
              },
              "answer": "den",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "dee.ex.p7ovvy4lxjqu0k",
            "dimension": "sentences",
            "unit": 14,
            "exercise": {
              "id": "placement.dee.ex.p7ovvy4lxjqu0k",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Das Buch ist ___ lang.",
                "translation": "The book is quite long.",
                "options": [
                  "ziemlich",
                  "sehr",
                  "ein bisschen",
                  "nicht"
                ]
              },
              "answer": "ziemlich",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "dee.ex.xtmvjal5yssfs2",
            "dimension": "structures",
            "unit": 16,
            "exercise": {
              "id": "placement.dee.ex.xtmvjal5yssfs2",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Im",
                  "Herbst",
                  "ist",
                  "es",
                  "oft",
                  "bewölkt"
                ],
                "translation": "In the fall it's often cloudy."
              },
              "answer": "Im Herbst ist es oft bewölkt.",
              "acceptedAnswers": [
                "Es ist im Herbst oft bewölkt.",
                "Oft ist es im Herbst bewölkt."
              ],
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
            "sourceId": "dee.ex.i8rjymzjzimxg1",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.dee.ex.i8rjymzjzimxg1",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Letztes Jahr bin ich ins ___ gefahren.",
                "translation": "Last year I traveled abroad.",
                "options": [
                  "Ausland",
                  "Reise",
                  "Koffer",
                  "Urlaub"
                ]
              },
              "answer": "Ausland",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "dee.ex.dwzm1ccwo7h6a2",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.dee.ex.dwzm1ccwo7h6a2",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Damals",
                  "waren",
                  "wir",
                  "sehr",
                  "glücklich"
                ],
                "translation": "Back then we were very happy."
              },
              "answer": "Damals waren wir sehr glücklich.",
              "acceptedAnswers": [
                "Wir waren damals sehr glücklich."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "dee.ex.i0wa7warjal805",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.dee.ex.i0wa7warjal805",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "dee.stim.a2-u6-einladung",
                  "document": "email",
                  "setting": "Sophie invites her friends to her birthday.",
                  "title": "Einladung",
                  "from": "Sophie",
                  "lines": [
                    "Hallo zusammen!",
                    "Am Samstag werde ich zwanzig! Ich lade euch zu meiner Feier ein.",
                    "Wir feiern um sieben Uhr im Garten.",
                    "Bitte bringt Saft oder Wasser mit. Keine Geschenke, bitte!",
                    "Ich hole euch um halb sieben am Bahnhof ab.",
                    "Bis Samstag! Sophie"
                  ]
                },
                "question": "What do the guests have to bring?",
                "options": [
                  "Juice or water.",
                  "A present.",
                  "A cake.",
                  "Nothing."
                ]
              },
              "answer": "Juice or water.",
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
            "sourceId": "dee.ex.t1vhijebkyhidn",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.dee.ex.t1vhijebkyhidn",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Ich",
                  "arbeite",
                  "mehr",
                  "als",
                  "du"
                ],
                "translation": "I work more than you. (informal)"
              },
              "answer": "Ich arbeite mehr als du.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "dee.ex.xl5i5okg75ndnf",
            "dimension": "context",
            "unit": 11,
            "exercise": {
              "id": "placement.dee.ex.xl5i5okg75ndnf",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "dee.stim.a2-u11-nachbarn",
                  "document": "post",
                  "setting": "Sara posts on social media about her neighbors and her boyfriend.",
                  "from": "Sara",
                  "lines": [
                    "Ich wohne seit drei Jahren in Berlin.",
                    "Meine Nachbarn heißen Paul und Emma. Sie sind seit zehn Jahren verheiratet.",
                    "Sie streiten sich nie und sie kochen oft zusammen. Das ist schön!",
                    "Mein Freund Tom und ich streiten uns oft. Aber zusammen sind wir sehr glücklich!"
                  ]
                },
                "question": "What is Paul and Emma's relationship like?",
                "options": [
                  "Very good: they never argue and they cook together.",
                  "They argue a lot.",
                  "They're getting married this year.",
                  "They don't know each other well."
                ]
              },
              "answer": "Very good: they never argue and they cook together.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "dee.ex.es0p5p68hh2pwu",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.dee.ex.es0p5p68hh2pwu",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "An deiner Stelle ___ ich mit dem Chef sprechen.",
                "translation": "If I were you, I would talk to the boss. (informal)",
                "options": [
                  "würde",
                  "werde",
                  "will",
                  "muss"
                ]
              },
              "answer": "würde",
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
            "sourceId": "dee.ex.r0cr23e4nyxyat",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.dee.ex.r0cr23e4nyxyat",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Wir",
                  "wandern",
                  "am",
                  "Samstag",
                  "gemeinsam",
                  "zum",
                  "See"
                ],
                "translation": "On Saturday we're hiking together to the lake."
              },
              "answer": "Wir wandern am Samstag gemeinsam zum See.",
              "acceptedAnswers": [
                "Am Samstag wandern wir gemeinsam zum See.",
                "Wir wandern gemeinsam am Samstag zum See.",
                "Gemeinsam wandern wir am Samstag zum See."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "dee.ex.lzpgfde2ugso1m",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.dee.ex.lzpgfde2ugso1m",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "dee.stim.b1-u4-zuerich",
                  "document": "email",
                  "setting": "Laura writes from Freiburg to her friend Hanna to tell her about a big plan.",
                  "from": "Laura",
                  "to": "Hanna",
                  "lines": [
                    "Liebe Hanna,",
                    "ich habe vor, im Herbst nach Zürich auszuwandern!",
                    "Dort möchte ich selbstständig als Köchin arbeiten.",
                    "In der Schweiz verdient man mehr, aber das Leben ist auch teurer.",
                    "Wenn ich mehr Geld hätte, würde ich ein kleines Restaurant kaufen.",
                    "Seit einem Jahr spare ich jeden Monat.",
                    "Wenn du Lust hast, besuchst du mich im Winter, ja? Bis bald!"
                  ]
                },
                "question": "What is Laura planning to do in the fall?",
                "options": [
                  "Emigrate to Zurich.",
                  "Visit Hanna.",
                  "Open a restaurant in Freiburg.",
                  "Travel around the world."
                ]
              },
              "answer": "Emigrate to Zurich.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "dee.ex.7jdwvwmu3tb0nn",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.dee.ex.7jdwvwmu3tb0nn",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "Weißt du, ___ der Kunde heute kommt?",
                "translation": "Do you know whether the client is coming today?",
                "options": [
                  "ob",
                  "dass",
                  "wenn",
                  "weil"
                ]
              },
              "answer": "ob",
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
            "sourceId": "dee.ex.03rt8hbdmz631x",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.dee.ex.03rt8hbdmz631x",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Ich",
                  "bin",
                  "nicht",
                  "von",
                  "meinem",
                  "Handy",
                  "abhängig"
                ],
                "translation": "I'm not dependent on my phone."
              },
              "answer": "Ich bin nicht von meinem Handy abhängig.",
              "acceptedAnswers": [
                "Von meinem Handy bin ich nicht abhängig."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "dee.ex.hqsxbeesy1yxr2",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.dee.ex.hqsxbeesy1yxr2",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "dee.stim.b1-u10-schlagzeilen",
                  "document": "notice",
                  "setting": "This morning’s headlines in a news app.",
                  "title": "Nachrichten am Morgen",
                  "lines": [
                    "Köln: Großes Fest im Park fand trotz Regen statt",
                    "München: Zug nach Wien kam drei Stunden zu spät",
                    "Hamburg: Polizei fand verlorenen Hund im Museum",
                    "Basel: Viele Leute kamen zur neuen Bäckerei am Rhein",
                    "Nachrichten am Handy: Junge Leute lesen oft nur die Schlagzeilen"
                  ]
                },
                "question": "What happened in Cologne?",
                "options": [
                  "There was a big festival in the park, even though it rained.",
                  "The festival was canceled because of the rain.",
                  "A train arrived three hours late.",
                  "The police found a dog in the park."
                ]
              },
              "answer": "There was a big festival in the park, even though it rained.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "dee.ex.96lw7632bhy96f",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.dee.ex.96lw7632bhy96f",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ wir das Fest im Juni machen?",
                "translation": "Could we have the party in June?",
                "options": [
                  "Könnten",
                  "Könnt",
                  "Könnte",
                  "Müssen"
                ]
              },
              "answer": "Könnten",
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
  "ja-from-en": {
    "courseCode": "ja-from-en",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Greetings and introductions",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "What are you doing?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Childhood memories",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "jae.ex.040dj13kbxmnpm",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.jae.ex.040dj13kbxmnpm",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "What does “なんさい” mean?",
              "payload": {
                "type": "translation_choice",
                "word": "なんさい",
                "options": [
                  "how old?",
                  "where from?",
                  "one thousand",
                  "one hundred"
                ]
              },
              "answer": "how old?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "jae.ex.kct8r7z300uf1i",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.jae.ex.kct8r7z300uf1i",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "あに ___ います。",
                "translation": "I have an older brother.",
                "options": [
                  "が",
                  "と",
                  "の",
                  "か"
                ]
              },
              "answer": "が",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jae.ex.cv9i7ltft9fk9g",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.jae.ex.cv9i7ltft9fk9g",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ 12時 に さかな を 食べます。",
                "translation": "At noon, at twelve, I eat fish.",
                "options": [
                  "ひる",
                  "よる",
                  "あさ",
                  "いま"
                ]
              },
              "answer": "ひる",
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
            "sourceId": "jae.ex.1t7fvm4num9cgg",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.jae.ex.1t7fvm4num9cgg",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "この ラーメン は ___ おいしくない です。",
                "translation": "This ramen isn't very good.",
                "options": [
                  "あまり",
                  "とても",
                  "でも",
                  "も"
                ]
              },
              "answer": "あまり",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jae.ex.vn08cx74yn2tav",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.jae.ex.vn08cx74yn2tav",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "すみません、 どようび は ちょっと ___ です。",
                "translation": "Sorry, I'm a little busy on Saturday.",
                "options": [
                  "いそがしい",
                  "ひま",
                  "いっしょに",
                  "しゅうまつ"
                ]
              },
              "answer": "いそがしい",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jae.ex.3wivcfc9y0olwr",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.jae.ex.3wivcfc9y0olwr",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "えき",
                  "まで",
                  "どうやって",
                  "行きます",
                  "か"
                ],
                "translation": "How do I get to the station?"
              },
              "answer": "えき まで どうやって 行きます か",
              "acceptedAnswers": [
                "どうやって えき まで 行きます か"
              ],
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
            "sourceId": "jae.ex.7qxi4n0wj3zmkh",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.jae.ex.7qxi4n0wj3zmkh",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "ここ で たばこ は ___ です。",
                "translation": "No cigarettes allowed here.",
                "options": [
                  "だめ",
                  "すき",
                  "しずか",
                  "ゆうめい"
                ]
              },
              "answer": "だめ",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jae.ex.0y3vtsyq98b3f4",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.jae.ex.0y3vtsyq98b3f4",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "おてら",
                  "に",
                  "2かい",
                  "行きました"
                ],
                "translation": "I went to the temple twice."
              },
              "answer": "おてら に 2かい 行きました",
              "acceptedAnswers": [
                "2かい おてら に 行きました"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jae.ex.ghgap0k8rzig1e",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.jae.ex.ghgap0k8rzig1e",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jae.stim.a2-u5-heya",
                  "document": "message",
                  "setting": "ルイス is looking for a place to live and writes to アナ about the rooms he saw.",
                  "from": "ルイス",
                  "to": "アナ",
                  "lines": [
                    "アナ さん、きょう へや を 見ました。",
                    "えき の ちかく の へや は せまい です。",
                    "こうえん の となり の へや は ひろくて しずか です。でも えき から とおい です。",
                    "まち の なか の へや が いちばん たかい です。",
                    "わたし は こうえん の となり の へや が いちばん すき です。"
                  ]
                },
                "question": "What's the room near the station like?",
                "options": [
                  "It's cramped.",
                  "It's spacious and quiet.",
                  "It's the most expensive.",
                  "It's far from the station."
                ]
              },
              "answer": "It's cramped.",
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
            "sourceId": "jae.ex.4q3u0uzchj3lim",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.jae.ex.4q3u0uzchj3lim",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "デザート",
                  "を",
                  "ふたつ",
                  "おねがいします"
                ],
                "translation": "Two desserts, please."
              },
              "answer": "デザート を ふたつ おねがいします",
              "acceptedAnswers": [
                "ふたつ デザート を おねがいします"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jae.ex.x6spmsgcjanp0x",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.jae.ex.x6spmsgcjanp0x",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jae.stim.a2-u10-kuruma",
                  "document": "post",
                  "setting": "Yui posts on social media about what she thinks of cars and bikes.",
                  "from": "ゆい",
                  "lines": [
                    "わたし の まち は えき から とおい です。",
                    "バス も あまり 来ない ので、 くるま が ひつよう です。",
                    "でも、 ともだち の けんた さん は くるま に はんたい です。",
                    "けんた さん は じてんしゃ の ほう が いい と おもって います。",
                    "でも、 ふゆ は さむい ので、 わたし は じてんしゃ に はんたい です。",
                    "どう おもいます か？"
                  ]
                },
                "question": "Why does Yui need a car?",
                "options": [
                  "Because the station is far and buses hardly ever come.",
                  "Because trains are expensive.",
                  "Because she works in another city.",
                  "Because she doesn't like walking."
                ]
              },
              "answer": "Because the station is far and buses hardly ever come.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "jae.ex.ev68eyb5gf5p9l",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.jae.ex.ev68eyb5gf5p9l",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "いっしょに 行きません か？ — すみません、 あした は ___…",
                "translation": "Do you want to go together? — Sorry, tomorrow is a bit…",
                "options": [
                  "ちょっと",
                  "とても",
                  "よく",
                  "いつも"
                ]
              },
              "answer": "ちょっと",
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
            "sourceId": "jae.ex.kaos15c4jw1rxz",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.jae.ex.kaos15c4jw1rxz",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "すこしずつ",
                  "日本語",
                  "が",
                  "はなせる",
                  "よう",
                  "に",
                  "なりました"
                ],
                "translation": "Little by little, I became able to speak Japanese."
              },
              "answer": "すこしずつ 日本語 が はなせる よう に なりました",
              "acceptedAnswers": [
                "日本語 が すこしずつ はなせる よう に なりました"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jae.ex.aqn5nnw5ftkj5y",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.jae.ex.aqn5nnw5ftkj5y",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jae.stim.b1-u4-shutchou",
                  "document": "schedule",
                  "setting": "Luis writes a business trip to Fukuoka in his planner.",
                  "title": "しゅっちょう の よてい",
                  "lines": [
                    "げつようび、 あさ 8時 の ひこうき で 福岡 へ 行きます。",
                    "2時 から おきゃくさん の かいしゃ で 会議 が あります。",
                    "よる は おきゃくさん と いっしょに ごはん を 食べます。",
                    "かようび、 10時 に 東京 に かえります。",
                    "かえった あと で、 じょうし に しゅっちょう の ほうこく を しなければ なりません。",
                    "しゅっちょう の しりょう は すいようび まで に だします。"
                  ]
                },
                "question": "How is Luis getting to Fukuoka?",
                "options": [
                  "By plane, on Monday at 8 a.m.",
                  "By train, on Monday afternoon.",
                  "By plane, on Tuesday at ten.",
                  "By bus, on Monday night."
                ]
              },
              "answer": "By plane, on Monday at 8 a.m.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "jae.ex.3h2yfzxoo1i4ft",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.jae.ex.3h2yfzxoo1i4ft",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "はやく よやく ___ よかった。 もう きっぷ が ありません。",
                "translation": "I should have booked earlier. There are no tickets left.",
                "options": [
                  "すれば",
                  "しなければ",
                  "して",
                  "しよう"
                ]
              },
              "answer": "すれば",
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
            "sourceId": "jae.ex.o471mdvob72tkd",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.jae.ex.o471mdvob72tkd",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Put the words in order",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "インターネット",
                  "で",
                  "けんさく",
                  "しました"
                ],
                "translation": "I searched for it online."
              },
              "answer": "インターネット で けんさく しました",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jae.ex.hwpi01nvwyvt01",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.jae.ex.hwpi01nvwyvt01",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Read and answer",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jae.stim.b1-u10-nikki",
                  "document": "post",
                  "setting": "Ayaka posts on social media about a rough day.",
                  "from": "あやか",
                  "lines": [
                    "きょう は ほんとうに こまりました。",
                    "あさ、 でんしゃ の なか で スマホ を なくして しまいました。",
                    "えき で きいても、 ありませんでした。",
                    "もう ない かもしれない と おもって、 なみだ が でそう でした。",
                    "でも、 よる けいさつ から でんわ が ありました。",
                    "スマホ は つぎ の えき に あった そう です。",
                    "ほんとうに ほっと しました。"
                  ]
                },
                "question": "What happened to Ayaka in the morning?",
                "options": [
                  "She lost her phone on the train.",
                  "She left her phone at home.",
                  "She got to the station late.",
                  "She had a fight with a friend on the train."
                ]
              },
              "answer": "She lost her phone on the train.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "jae.ex.gicoce9hhkol2w",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.jae.ex.gicoce9hhkol2w",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete the sentence",
              "payload": {
                "type": "fill_blank",
                "sentence": "ふたつ の みせ を ___、 やすい ほう で かいました。",
                "translation": "I compared the two stores and bought at the cheaper one.",
                "options": [
                  "くらべて",
                  "くらべる",
                  "くらべた",
                  "くらべ"
                ]
              },
              "answer": "くらべて",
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
  "es-from-fr": {
    "courseCode": "es-from-fr",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Salutations et présentations",
        "units": 17
      },
      {
        "level": "A2",
        "firstUnitTitle": "Qu’est-ce que tu as fait ce week-end ?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Expériences de vie",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "esf.ex.qp77s0h7ic3opj",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.esf.ex.qp77s0h7ic3opj",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Que veut dire « ¿cuántos años tienes? » ?",
              "payload": {
                "type": "translation_choice",
                "word": "¿cuántos años tienes?",
                "options": [
                  "tu as quel âge ?",
                  "tu viens d’où ?",
                  "comment tu t’appelles ?",
                  "comment vas-tu ?"
                ]
              },
              "answer": "tu as quel âge ?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "esf.ex.a90530z2vx6g6j",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.esf.ex.a90530z2vx6g6j",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Mi celular es ___ y blanco.",
                "translation": "Mon portable est petit et blanc.",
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
            "sourceId": "esf.ex.281uhtmqft3uij",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.esf.ex.281uhtmqft3uij",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Quisiera ___ croissants, por favor.",
                "translation": "Je voudrais deux croissants, s’il vous plaît.",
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
            "sourceId": "esf.ex.h7rydgla5a6p2j",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.esf.ex.h7rydgla5a6p2j",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "La camiseta es muy ___.",
                "translation": "Le t-shirt est très cher.",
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
            "sourceId": "esf.ex.1s5ssvs79neb5h",
            "dimension": "sentences",
            "unit": 15,
            "exercise": {
              "id": "placement.esf.ex.1s5ssvs79neb5h",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "¿Cuándo es tu ___?",
                "translation": "C’est quand, ton anniversaire ?",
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
            "sourceId": "esf.ex.oa3cmmkavw339s",
            "dimension": "structures",
            "unit": 16,
            "exercise": {
              "id": "placement.esf.ex.oa3cmmkavw339s",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "La mer est plus belle que la ville."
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
            "sourceId": "esf.ex.bbh2l12yy30vve",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.esf.ex.bbh2l12yy30vve",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "¿Tienes el ___? — Sí, está en mi mochila.",
                "translation": "Tu as le passeport ? — Oui, il est dans mon sac à dos.",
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
            "sourceId": "esf.ex.d3yc80dwfw8gxu",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.esf.ex.d3yc80dwfw8gxu",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "J’ai beaucoup de souvenirs de mon enfance."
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
            "sourceId": "esf.ex.1g7ntiyvkogr29",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.esf.ex.1g7ntiyvkogr29",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "esf.stim.a2-u5-noticia",
                  "document": "message",
                  "setting": "Ana écrit à son voisin Mateo à propos de quelque chose qui s’est passé dans leur rue.",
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
                "question": "Quel temps faisait-il hier soir ?",
                "options": [
                  "Il pleuvait beaucoup",
                  "Il faisait très chaud",
                  "Il neigeait",
                  "Il faisait beau"
                ]
              },
              "answer": "Il pleuvait beaucoup",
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
            "sourceId": "esf.ex.jl1bjoh6e1c15b",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.esf.ex.jl1bjoh6e1c15b",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "J’ai mal à la jambe et j’ai de la fièvre."
              },
              "answer": "Me duele la pierna y tengo fiebre.",
              "acceptedAnswers": [
                "Tengo fiebre y me duele la pierna."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "esf.ex.saa2gra4ol2usr",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.esf.ex.saa2gra4ol2usr",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "esf.stim.a2-u10-facultad",
                  "document": "message",
                  "setting": "Un SMS de Valentina (Valen) à son papa.",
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
                "question": "Que doit faire son papa pour lire l’e-mail ?",
                "options": [
                  "Télécharger l’appli de la fac",
                  "Appeler la fac",
                  "Changer son mot de passe",
                  "Acheter un nouvel ordinateur"
                ]
              },
              "answer": "Télécharger l’appli de la fac",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "esf.ex.mjmd1a4mb1vd85",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.esf.ex.mjmd1a4mb1vd85",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Nunca nos ___. Nos llevamos muy bien.",
                "translation": "Nous ne nous disputons jamais. Nous nous entendons très bien.",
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
            "sourceId": "esf.ex.h2h4infruw17zb",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.esf.ex.h2h4infruw17zb",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "Mon passe-temps préféré, c’est courir dans le parc."
              },
              "answer": "Mi pasatiempo favorito es correr en el parque.",
              "acceptedAnswers": [
                "Correr en el parque es mi pasatiempo favorito."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "esf.ex.n5zktn2nlnrens",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.esf.ex.n5zktn2nlnrens",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "esf.stim.b1-u4-cafeteria",
                  "document": "post",
                  "setting": "Tomás écrit sur ses projets le jour de son anniversaire.",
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
                "question": "Que saura Tomás si son projet ne marche pas ?",
                "options": [
                  "Qu’au moins, il aura essayé",
                  "Qu’il doit retourner à Puebla",
                  "Qu’il a besoin de plus d’argent",
                  "Qu’Oaxaca était une mauvaise idée"
                ]
              },
              "answer": "Qu’au moins, il aura essayé",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "esf.ex.lhkj0c0dfttfwn",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.esf.ex.lhkj0c0dfttfwn",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Es importante que ___ la carta antes de la fecha límite.",
                "translation": "Il est important que tu envoies la lettre avant la date limite.",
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
            "sourceId": "esf.ex.h89h43v9qqenx8",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.esf.ex.h89h43v9qqenx8",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "Je te l’envoie par message ce soir."
              },
              "answer": "Te lo mando por mensaje esta noche.",
              "acceptedAnswers": [
                "Esta noche te lo mando por mensaje.",
                "Te lo mando esta noche por mensaje."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "esf.ex.1sbjokekx1kj5f",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.esf.ex.1sbjokekx1kj5f",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "esf.stim.b1-u10-articulo",
                  "document": "description",
                  "setting": "Un article de journal le lendemain de la tempête.",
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
                "question": "Qu’a raconté Rosa au journal ?",
                "options": [
                  "Que l’eau est arrivée dans sa cuisine en dix minutes",
                  "Que c’était la tempête la plus forte de l’année",
                  "Que 300 maisons ont des problèmes d’eau",
                  "Que les écoles allaient rouvrir lundi"
                ]
              },
              "answer": "Que l’eau est arrivée dans sa cuisine en dix minutes",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "esf.ex.x8gshdv3zzzl9h",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.esf.ex.x8gshdv3zzzl9h",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Me ___: ahora estoy de acuerdo contigo.",
                "translation": "Tu m’as convaincu : maintenant, je suis d’accord avec toi.",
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
  "it-from-fr": {
    "courseCode": "it-from-fr",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Salutations et présentations",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "Qu’est-ce que tu as fait ce week-end ?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Expériences de vie",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "itf.ex.l1rf3nzdxk8bpd",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.itf.ex.l1rf3nzdxk8bpd",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Que veut dire « hai » ?",
              "payload": {
                "type": "translation_choice",
                "word": "hai",
                "options": [
                  "tu as",
                  "j’ai",
                  "il/elle a",
                  "tu es"
                ]
              },
              "answer": "tu as",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "itf.ex.1ig7m8jc4fls11",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.itf.ex.1ig7m8jc4fls11",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "La penna è ___.",
                "translation": "Le stylo est rouge.",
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
            "sourceId": "itf.ex.9lyhyz37i72lac",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.itf.ex.9lyhyz37i72lac",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Un ___, per favore.",
                "translation": "Un thé, s’il vous plaît.",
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
            "sourceId": "itf.ex.11sgubino11m08",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.itf.ex.11sgubino11m08",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Oggi non ___, domani sì.",
                "translation": "Aujourd’hui, je ne peux pas, demain oui.",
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
            "sourceId": "itf.ex.g5960sjkccwc8s",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.itf.ex.g5960sjkccwc8s",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Mio fratello è ___ in un negozio.",
                "translation": "Mon frère est vendeur dans un magasin.",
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
            "sourceId": "itf.ex.304l5w18gv5a81",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.itf.ex.304l5w18gv5a81",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Il",
                  "primo",
                  "maggio",
                  "è",
                  "festa"
                ],
                "translation": "Le 1er mai est férié."
              },
              "answer": "Il primo maggio è festa.",
              "acceptedAnswers": [
                "È festa il primo maggio."
              ],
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
            "sourceId": "itf.ex.cnn9hpwhm92sdc",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.itf.ex.cnn9hpwhm92sdc",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Sono ___ sul treno a Milano.",
                "translation": "Je suis monté dans le train à Milan.",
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
            "sourceId": "itf.ex.kfckcchntga8bi",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.itf.ex.kfckcchntga8bi",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "Quand j’étais petit, je jouais toujours sur la place."
              },
              "answer": "Da bambino giocavo sempre in piazza.",
              "acceptedAnswers": [
                "Giocavo sempre in piazza da bambino."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "itf.ex.wcq0h68zdong3a",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.itf.ex.wcq0h68zdong3a",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "itf.stim.a2-u5-imbarazzo",
                  "document": "post",
                  "setting": "Giorgio raconte un moment gênant sur les réseaux sociaux.",
                  "from": "Giorgio",
                  "title": "Che figura!",
                  "lines": [
                    "Ieri mattina pioveva e io ero in ritardo.",
                    "Mentre correvo verso l’ufficio, sono caduto davanti a tutti i colleghi!",
                    "Ero così imbarazzato… Ma un collega mi ha aiutato e poi abbiamo riso insieme."
                  ]
                },
                "question": "Qu’est-il arrivé à Giorgio ?",
                "options": [
                  "Il est tombé devant ses collègues",
                  "Il est arrivé en retard et s’est fait gronder",
                  "Il a perdu son portefeuille",
                  "Il s’est fait tremper par la pluie"
                ]
              },
              "answer": "Il est tombé devant ses collègues",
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
            "sourceId": "itf.ex.kxeah437zwbi6u",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.itf.ex.kxeah437zwbi6u",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Bevi",
                  "molta",
                  "acqua",
                  "e",
                  "riposati"
                ],
                "translation": "Bois beaucoup d’eau et repose-toi."
              },
              "answer": "Bevi molta acqua e riposati.",
              "acceptedAnswers": [
                "Riposati e bevi molta acqua."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "itf.ex.43ij3li28odt37",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.itf.ex.43ij3li28odt37",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "itf.stim.a2-u10-chat",
                  "document": "message",
                  "setting": "Le groupe de la famille, le jour de l’anniversaire de mamie.",
                  "title": "Famiglia ❤️",
                  "lines": [
                    "Mamma: Avete scritto alla nonna per il suo compleanno?",
                    "Paolo: Sì, le ho mandato un messaggio stamattina.",
                    "Anna: Io la chiamo stasera, con una videochiamata!",
                    "Mamma: Bravi! E al nonno? Gli scrivete anche voi?"
                  ]
                },
                "question": "Qu’a fait Paolo pour l’anniversaire de mamie ?",
                "options": [
                  "Il lui a envoyé un message le matin",
                  "Il lui a téléphoné",
                  "Il lui a fait un appel vidéo",
                  "Rien pour l’instant"
                ]
              },
              "answer": "Il lui a envoyé un message le matin",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "itf.ex.hwae3lfiumddjf",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.itf.ex.hwae3lfiumddjf",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Vai in palestra? — Sì, ___ vado ogni giorno.",
                "translation": "Tu vas à la salle de sport ? — Oui, j’y vais tous les jours.",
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
            "sourceId": "itf.ex.cr29b2akaqs12u",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.itf.ex.cr29b2akaqs12u",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "In",
                  "palestra",
                  "mi",
                  "annoio",
                  "troppo"
                ],
                "translation": "À la salle de sport, je m’ennuie trop."
              },
              "answer": "In palestra mi annoio troppo.",
              "acceptedAnswers": [
                "Mi annoio troppo in palestra."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "itf.ex.xzuc29y92w8xpk",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.itf.ex.xzuc29y92w8xpk",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "itf.stim.b1-u4-sogni",
                  "document": "post",
                  "setting": "Giorgia, une jeune femme de Bologna, publie ses projets pour les prochaines années.",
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
                "question": "Qu’est-ce que Giorgia aimerait faire à l’avenir, en plus du restaurant ?",
                "options": [
                  "Écrire un livre de recettes",
                  "Ouvrir une école de cuisine",
                  "S’installer dans une autre ville",
                  "Travailler dans un hôtel"
                ]
              },
              "answer": "Écrire un livre de recettes",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "itf.ex.d7iwic7tbeziw6",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.itf.ex.d7iwic7tbeziw6",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ signora, Le scrivo per candidarmi.",
                "translation": "Chère Madame, je vous écris pour postuler.",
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
            "sourceId": "itf.ex.jx11nhqqm1xib4",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.itf.ex.jx11nhqqm1xib4",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "Voici la personne avec qui je parle tous les jours."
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
            "sourceId": "itf.ex.mxv6270s7no48e",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.itf.ex.mxv6270s7no48e",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "itf.stim.b1-u10-titoli",
                  "document": "notice",
                  "setting": "La une d’un journal en ligne affiche les titres du jour.",
                  "title": "I titoli di oggi",
                  "lines": [
                    "Alluvione in Romagna: il governo annuncia aiuti per le famiglie.",
                    "Milano: da lunedì i biglietti dell’autobus costano di più.",
                    "Calcio: il Napoli vince a Torino e resta primo.",
                    "Meteo: secondo gli esperti, nel fine settimana arriva il caldo.",
                    "Cultura: a Venezia apre una mostra su Tiziano."
                  ]
                },
                "question": "Qu’est-ce qui change à Milan à partir de lundi ?",
                "options": [
                  "Les tickets de bus coûtent plus cher",
                  "Les bus sont gratuits",
                  "Une nouvelle exposition ouvre",
                  "Il y a des averses tout le week-end"
                ]
              },
              "answer": "Les tickets de bus coûtent plus cher",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "itf.ex.2wzdl8opzjlgw0",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.itf.ex.2wzdl8opzjlgw0",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Non mi fido ___ lui.",
                "translation": "Je ne lui fais pas confiance.",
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
  "pt-from-fr": {
    "courseCode": "pt-from-fr",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Salutations et présentations",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "Qu’est-ce que tu as fait ce week-end ?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Expériences de vie",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "ptf.ex.mh1y7p39qari93",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.ptf.ex.mh1y7p39qari93",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Que veut dire « anos » ?",
              "payload": {
                "type": "translation_choice",
                "word": "anos",
                "options": [
                  "ans",
                  "j’ai",
                  "vingt",
                  "neuf"
                ]
              },
              "answer": "ans",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "ptf.ex.9volz8vvbor6c8",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.ptf.ex.9volz8vvbor6c8",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "A caneta é ___.",
                "translation": "Le stylo est rouge.",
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
            "sourceId": "ptf.ex.yj5boq7jjh82ia",
            "dimension": "sentences",
            "unit": 8,
            "exercise": {
              "id": "placement.ptf.ex.yj5boq7jjh82ia",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Almoço e ___ trabalho.",
                "translation": "Je déjeune et après, je travaille.",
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
            "sourceId": "ptf.ex.2vvj0lauw4vtqt",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.ptf.ex.2vvj0lauw4vtqt",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Hoje eu não ___, amanhã sim.",
                "translation": "Aujourd’hui, je ne peux pas, mais demain oui.",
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
            "sourceId": "ptf.ex.2kkl5h8qrum71m",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.ptf.ex.2kkl5h8qrum71m",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ela trabalha em um ___ no centro.",
                "translation": "Elle travaille dans un bureau du centre-ville.",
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
            "sourceId": "ptf.ex.afqvpgq19x2ibi",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.ptf.ex.afqvpgq19x2ibi",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "En décembre, il fait très chaud au Brésil."
              },
              "answer": "Em dezembro faz muito calor no Brasil.",
              "acceptedAnswers": [
                "Faz muito calor no Brasil em dezembro.",
                "No Brasil faz muito calor em dezembro.",
                "Em dezembro no Brasil faz muito calor.",
                "No Brasil em dezembro faz muito calor.",
                "Faz muito calor em dezembro no Brasil."
              ],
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
            "sourceId": "ptf.ex.0aa9gmnm33v7il",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.ptf.ex.0aa9gmnm33v7il",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "A ___ foi longa, mas legal.",
                "translation": "Le voyage a été long, mais sympa.",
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
            "sourceId": "ptf.ex.acvugit1lzb4mz",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.ptf.ex.acvugit1lzb4mz",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "Mon grand-père habitait dans une ferme."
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
            "sourceId": "ptf.ex.zm7xi0efqm6suw",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.ptf.ex.zm7xi0efqm6suw",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ptf.stim.a2-u5-praia",
                  "document": "post",
                  "setting": "Une fille raconte ce qui lui est arrivé à la plage.",
                  "from": "Júlia",
                  "title": "Que dia!",
                  "lines": [
                    "Vocês não vão acreditar no que aconteceu ontem!",
                    "Primeiro, a gente estava tomando sol na praia de Copacabana.",
                    "De repente, um cachorro pegou a minha sandália e saiu correndo.",
                    "Enquanto todo mundo ria, eu corria atrás dele. No final, o dono devolveu a sandália."
                  ]
                },
                "question": "Que faisaient-ils à la plage ?",
                "options": [
                  "Ils prenaient le soleil",
                  "Ils jouaient au foot",
                  "Ils nageaient",
                  "Ils mangeaient"
                ]
              },
              "answer": "Ils prenaient le soleil",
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
            "sourceId": "ptf.ex.y8565j51y5ss34",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.ptf.ex.y8565j51y5ss34",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "J’ai déjà pris rendez-vous pour demain."
              },
              "answer": "Já marquei uma consulta para amanhã.",
              "acceptedAnswers": [
                "Já marquei para amanhã uma consulta.",
                "Para amanhã já marquei uma consulta."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ptf.ex.4q22zrgwo2zvgn",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.ptf.ex.4q22zrgwo2zvgn",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ptf.stim.a2-u10-app",
                  "document": "notice",
                  "setting": "Le mode d’emploi de l’appli d’une bibliothèque.",
                  "title": "Aplicativo da biblioteca",
                  "lines": [
                    "Baixe o aplicativo da Biblioteca Municipal.",
                    "Crie uma conta com o seu e-mail e escolha uma senha.",
                    "Não compartilhe a sua senha com ninguém.",
                    "Para apagar a sua conta, fale com a biblioteca."
                  ]
                },
                "question": "Que faut-il faire d’abord ?",
                "options": [
                  "Télécharger l’appli de la bibliothèque",
                  "Aller à la bibliothèque",
                  "Envoyer un e-mail",
                  "Supprimer le compte"
                ]
              },
              "answer": "Télécharger l’appli de la bibliothèque",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "ptf.ex.w1b6uiev41cf0d",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.ptf.ex.w1b6uiev41cf0d",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ela ___ sente cansada hoje.",
                "translation": "Elle se sent fatiguée aujourd’hui.",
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
            "sourceId": "ptf.ex.9zk51ql9vyo7mo",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.ptf.ex.9zk51ql9vyo7mo",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "Mon passe-temps préféré, c’est dessiner."
              },
              "answer": "O meu passatempo favorito é desenhar.",
              "acceptedAnswers": [
                "Desenhar é o meu passatempo favorito."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "ptf.ex.ful6n1ae4xgmjt",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.ptf.ex.ful6n1ae4xgmjt",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ptf.stim.b1-u4-daqui",
                  "document": "post",
                  "setting": "Gabi publie sur un réseau social comment elle imagine sa vie dans cinq ans.",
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
                "question": "Que fera Gabi quand elle aura de l’argent ?",
                "options": [
                  "Visiter la Chapada Diamantina",
                  "Acheter une voiture",
                  "Déménager à Belém",
                  "Arrêter de travailler"
                ]
              },
              "answer": "Visiter la Chapada Diamantina",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "ptf.ex.oko9b6i58c0w1p",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.ptf.ex.oko9b6i58c0w1p",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "É importante que você ___ a carta antes do prazo.",
                "translation": "Il est important que tu envoies la lettre avant la date limite.",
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
            "sourceId": "ptf.ex.omdgp47e2z13kc",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.ptf.ex.omdgp47e2z13kc",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "Je cherche un appareil qui ait une bonne batterie."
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
            "sourceId": "ptf.ex.361jc8dpz6und9",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.ptf.ex.361jc8dpz6und9",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "ptf.stim.b1-u10-manchetes",
                  "document": "post",
                  "setting": "Les gros titres du jour sur un site d’infos.",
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
                "question": "Pourquoi cinquante familles sont-elles à la rue à Recife ?",
                "options": [
                  "À cause d’une tempête",
                  "À cause d’un incendie",
                  "À cause d’un match de foot",
                  "À cause d’une fête"
                ]
              },
              "answer": "À cause d’une tempête",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "ptf.ex.na92kduhi74y47",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.ptf.ex.na92kduhi74y47",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Eu ___ ao cinema hoje, mas estou muito cansado.",
                "translation": "J’irais bien au cinéma aujourd’hui, mais je suis très fatigué.",
                "options": [
                  "iria",
                  "fui",
                  "vai"
                ]
              },
              "answer": "iria",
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
  "zh-from-fr": {
    "courseCode": "zh-from-fr",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Tons et salutations",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "Qu’est-ce que tu as fait ce week-end ?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Expériences de vie",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "zhf.ex.1n0f5xp33g19p7",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.zhf.ex.1n0f5xp33g19p7",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Que veut dire « 多大 » ?",
              "payload": {
                "type": "translation_choice",
                "word": "多大",
                "options": [
                  "quel âge ?",
                  "quel ?",
                  "combien ?",
                  "cette année"
                ]
              },
              "answer": "quel âge ?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhf.ex.of8m1ndlepegey",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.zhf.ex.of8m1ndlepegey",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "这是___的电脑？",
                "translation": "À qui est cet ordinateur ?",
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
            "sourceId": "zhf.ex.gnrurquj38uoy7",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.zhf.ex.gnrurquj38uoy7",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "这个苹果很___。",
                "translation": "Cette pomme est très bonne.",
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
            "sourceId": "zhf.ex.59cyi2ntu44812",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zhf.ex.59cyi2ntu44812",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "她___漂亮。",
                "translation": "Elle est très jolie.",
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
            "sourceId": "zhf.ex.ofop3rt4slgbp0",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.zhf.ex.ofop3rt4slgbp0",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "她是我的___，我们都是大学生。",
                "translation": "C’est ma camarade de classe ; nous sommes toutes les deux étudiantes à l’université.",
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
            "sourceId": "zhf.ex.3vvyvssjmn5flf",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.zhf.ex.3vvyvssjmn5flf",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "Mon anniversaire, c’est le 8 mai."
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
            "sourceId": "zhf.ex.scy7w6ucte0vl8",
            "dimension": "sentences",
            "unit": 3,
            "exercise": {
              "id": "placement.zhf.ex.scy7w6ucte0vl8",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "我不能吃___的。",
                "translation": "Je ne peux pas manger piquant.",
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
            "sourceId": "zhf.ex.kj0rq4bzbo6wos",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.zhf.ex.kj0rq4bzbo6wos",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "我",
                  "晚上",
                  "给",
                  "你",
                  "打电话"
                ],
                "translation": "Je t’appelle ce soir."
              },
              "answer": "我晚上给你打电话。",
              "acceptedAnswers": [
                "晚上我给你打电话。"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhf.ex.kyphq9o10j1o5j",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.zhf.ex.kyphq9o10j1o5j",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhf.stim.a2-u5-qingjia",
                  "document": "message",
                  "setting": "Anna écrit à son professeur.",
                  "from": "安娜",
                  "to": "陈老师",
                  "lines": [
                    "陈老师，您好！",
                    "我生病了，发烧，今天不能来学校。",
                    "对不起！"
                  ]
                },
                "question": "Pourquoi Anna ne va-t-elle pas à l’école ?",
                "options": [
                  "Elle est tombée malade et a de la fièvre",
                  "Elle a mal au ventre",
                  "Elle doit travailler",
                  "Elle ne s’est pas réveillée"
                ]
              },
              "answer": "Elle est tombée malade et a de la fièvre",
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
            "sourceId": "zhf.ex.09ojru8njn1d73",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.zhf.ex.09ojru8njn1d73",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "Je t’ai envoyé les photos."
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
            "sourceId": "zhf.ex.e5p3q7b3ifdoun",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.zhf.ex.e5p3q7b3ifdoun",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhf.stim.a2-u10-jiehun",
                  "document": "post",
                  "setting": "Wang Ming annonce une nouvelle dans sa famille.",
                  "from": "王明",
                  "lines": [
                    "我姐姐下个月结婚！",
                    "她的男朋友是我们的邻居。",
                    "他们是小的时候认识的。",
                    "我们都很高兴！"
                  ]
                },
                "question": "Qui se marie le mois prochain ?",
                "options": [
                  "La grande sœur de Wang Ming",
                  "Wang Ming",
                  "La voisine de Wang Ming",
                  "Le frère de Wang Ming"
                ]
              },
              "answer": "La grande sœur de Wang Ming",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhf.ex.3r5jykdamisivx",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zhf.ex.3r5jykdamisivx",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "先写作业，___玩游戏。",
                "translation": "Fais d’abord tes devoirs, ensuite tu joueras.",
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
            "sourceId": "zhf.ex.etaw3f1mpt9zoh",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.zhf.ex.etaw3f1mpt9zoh",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "Grand-mère danse sur la place tous les soirs."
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
            "sourceId": "zhf.ex.0g8rt9hgtkplcr",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.zhf.ex.0g8rt9hgtkplcr",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhf.stim.b1-u4-xinnian",
                  "document": "post",
                  "setting": "Mark publie ses bonnes résolutions pour la nouvelle année.",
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
                "question": "Pourquoi Mark veut-il beaucoup étudier le chinois ?",
                "options": [
                  "Pour aller étudier en Chine",
                  "Pour travailler dans un café",
                  "Pour déménager à Shenzhen",
                  "Pour lire le journal"
                ]
              },
              "answer": "Pour aller étudier en Chine",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhf.ex.mzqknusr0r2pqz",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.zhf.ex.mzqknusr0r2pqz",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___的张经理：您好！",
                "translation": "Madame la directrice Zhang, bonjour !",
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
            "sourceId": "zhf.ex.1ndplzlsax4akm",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.zhf.ex.1ndplzlsax4akm",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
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
                "translation": "Le portable n’a plus de batterie."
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
            "sourceId": "zhf.ex.o7fn5uh30j0oi2",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.zhf.ex.o7fn5uh30j0oi2",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhf.stim.b1-u10-kaihui",
                  "document": "message",
                  "setting": "Lin Xiaoyu résume à ses camarades ce que le prof a dit pendant la réunion.",
                  "from": "林小雨",
                  "lines": [
                    "大家好！今天开会的时候，陈老师说下个星期一要考试。",
                    "他告诉我们，考试以前要多看书。",
                    "老师问大家有没有问题。",
                    "他还让我们星期五以前把作业发给他。",
                    "听说这次考试是一个小时。"
                  ]
                },
                "question": "Qu’est-ce que le professeur Chen leur a demandé ?",
                "options": [
                  "De lui envoyer les devoirs avant vendredi",
                  "De venir samedi",
                  "De lire le journal",
                  "De ne pas poser de questions"
                ]
              },
              "answer": "De lui envoyer les devoirs avant vendredi",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhf.ex.bvccssrhvpglp3",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zhf.ex.bvccssrhvpglp3",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "他太忙了，___早饭都没吃。",
                "translation": "Il était tellement occupé qu’il n’a même pas pris de petit-déjeuner.",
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
  "ja-from-fr": {
    "courseCode": "ja-from-fr",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Salutations et présentations",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "Qu’est-ce que tu fais ?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Souvenirs d’enfance",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "jaf.ex.ngqsmroxmxh8o0",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.jaf.ex.ngqsmroxmxh8o0",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Que veut dire « なんさい » ?",
              "payload": {
                "type": "translation_choice",
                "word": "なんさい",
                "options": [
                  "quel âge ?",
                  "d’où ?",
                  "mille",
                  "cent"
                ]
              },
              "answer": "quel âge ?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "jaf.ex.hvvuicrrlxd9ws",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.jaf.ex.hvvuicrrlxd9ws",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "あに ___ います。",
                "translation": "J’ai un grand frère.",
                "options": [
                  "が",
                  "と",
                  "の",
                  "か"
                ]
              },
              "answer": "が",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jaf.ex.bkmzep88eq7o9q",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.jaf.ex.bkmzep88eq7o9q",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ 12時 に さかな を 食べます。",
                "translation": "À midi, à douze heures, je mange du poisson.",
                "options": [
                  "ひる",
                  "よる",
                  "あさ",
                  "いま"
                ]
              },
              "answer": "ひる",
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
            "sourceId": "jaf.ex.6hfscjqdc495l9",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.jaf.ex.6hfscjqdc495l9",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "この ラーメン は ___ おいしくない です。",
                "translation": "Ces ramen ne sont pas très bons.",
                "options": [
                  "あまり",
                  "とても",
                  "でも",
                  "も"
                ]
              },
              "answer": "あまり",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jaf.ex.oj0qb2mj21mvdo",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.jaf.ex.oj0qb2mj21mvdo",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "すみません、 どようび は ちょっと ___ です。",
                "translation": "Désolé, samedi je suis un peu occupé.",
                "options": [
                  "いそがしい",
                  "ひま",
                  "いっしょに",
                  "しゅうまつ"
                ]
              },
              "answer": "いそがしい",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jaf.ex.keel0t01uytvzk",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.jaf.ex.keel0t01uytvzk",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "えき",
                  "まで",
                  "どうやって",
                  "行きます",
                  "か"
                ],
                "translation": "Comment je vais à la gare ?"
              },
              "answer": "えき まで どうやって 行きます か",
              "acceptedAnswers": [
                "どうやって えき まで 行きます か"
              ],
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
            "sourceId": "jaf.ex.2p68vs4lavkhjj",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.jaf.ex.2p68vs4lavkhjj",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "ここ で たばこ は ___ です。",
                "translation": "Ici, les cigarettes sont interdites.",
                "options": [
                  "だめ",
                  "すき",
                  "しずか",
                  "ゆうめい"
                ]
              },
              "answer": "だめ",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jaf.ex.zvvbk8p70hg9lv",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.jaf.ex.zvvbk8p70hg9lv",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "おてら",
                  "に",
                  "2かい",
                  "行きました"
                ],
                "translation": "Je suis allé deux fois au temple."
              },
              "answer": "おてら に 2かい 行きました",
              "acceptedAnswers": [
                "2かい おてら に 行きました"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jaf.ex.y9fthi51ikxvch",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.jaf.ex.y9fthi51ikxvch",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jaf.stim.a2-u5-heya",
                  "document": "message",
                  "setting": "ルイス cherche un logement et écrit à アナ au sujet des chambres qu’il a visitées.",
                  "from": "ルイス",
                  "to": "アナ",
                  "lines": [
                    "アナ さん、きょう へや を 見ました。",
                    "えき の ちかく の へや は せまい です。",
                    "こうえん の となり の へや は ひろくて しずか です。でも えき から とおい です。",
                    "まち の なか の へや が いちばん たかい です。",
                    "わたし は こうえん の となり の へや が いちばん すき です。"
                  ]
                },
                "question": "Comment est la chambre près de la gare ?",
                "options": [
                  "Elle est étroite.",
                  "Elle est spacieuse et calme.",
                  "C’est la plus chère.",
                  "Elle est loin de la gare."
                ]
              },
              "answer": "Elle est étroite.",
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
            "sourceId": "jaf.ex.2tfjhwqc3zfgbv",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.jaf.ex.2tfjhwqc3zfgbv",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "デザート",
                  "を",
                  "ふたつ",
                  "おねがいします"
                ],
                "translation": "Deux desserts, s’il vous plaît."
              },
              "answer": "デザート を ふたつ おねがいします",
              "acceptedAnswers": [
                "ふたつ デザート を おねがいします"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jaf.ex.humahzoqopakwv",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.jaf.ex.humahzoqopakwv",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jaf.stim.a2-u10-kuruma",
                  "document": "post",
                  "setting": "Yui raconte sur un réseau social ce qu’elle pense de la voiture et du vélo.",
                  "from": "ゆい",
                  "lines": [
                    "わたし の まち は えき から とおい です。",
                    "バス も あまり 来ない ので、 くるま が ひつよう です。",
                    "でも、 ともだち の けんた さん は くるま に はんたい です。",
                    "けんた さん は じてんしゃ の ほう が いい と おもって います。",
                    "でも、 ふゆ は さむい ので、 わたし は じてんしゃ に はんたい です。",
                    "どう おもいます か？"
                  ]
                },
                "question": "Pourquoi Yui a-t-elle besoin d’une voiture ?",
                "options": [
                  "Parce que la gare est loin et qu’il ne passe presque pas de bus.",
                  "Parce que les trains coûtent cher.",
                  "Parce qu’elle travaille dans une autre ville.",
                  "Parce qu’elle n’aime pas marcher."
                ]
              },
              "answer": "Parce que la gare est loin et qu’il ne passe presque pas de bus.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "jaf.ex.iu7vjoj5rggn66",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.jaf.ex.iu7vjoj5rggn66",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "いっしょに 行きません か？ — すみません、 あした は ___…",
                "translation": "On y va ensemble ? — Désolé, demain, c’est un peu…",
                "options": [
                  "ちょっと",
                  "とても",
                  "よく",
                  "いつも"
                ]
              },
              "answer": "ちょっと",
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
            "sourceId": "jaf.ex.e48ohlos87czt2",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.jaf.ex.e48ohlos87czt2",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "すこしずつ",
                  "日本語",
                  "が",
                  "はなせる",
                  "よう",
                  "に",
                  "なりました"
                ],
                "translation": "Petit à petit, j’ai fini par savoir parler japonais."
              },
              "answer": "すこしずつ 日本語 が はなせる よう に なりました",
              "acceptedAnswers": [
                "日本語 が すこしずつ はなせる よう に なりました"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jaf.ex.8qnaszmq75suz3",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.jaf.ex.8qnaszmq75suz3",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jaf.stim.b1-u4-shutchou",
                  "document": "schedule",
                  "setting": "Luis note dans son agenda un déplacement professionnel à Fukuoka.",
                  "title": "しゅっちょう の よてい",
                  "lines": [
                    "げつようび、 あさ 8時 の ひこうき で 福岡 へ 行きます。",
                    "2時 から おきゃくさん の かいしゃ で 会議 が あります。",
                    "よる は おきゃくさん と いっしょに ごはん を 食べます。",
                    "かようび、 10時 に 東京 に かえります。",
                    "かえった あと で、 じょうし に しゅっちょう の ほうこく を しなければ なりません。",
                    "しゅっちょう の しりょう は すいようび まで に だします。"
                  ]
                },
                "question": "Comment Luis va-t-il à Fukuoka ?",
                "options": [
                  "En avion, lundi à huit heures du matin.",
                  "En train, lundi après-midi.",
                  "En avion, mardi à dix heures.",
                  "En bus, lundi soir."
                ]
              },
              "answer": "En avion, lundi à huit heures du matin.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "jaf.ex.ac3p2d3ma7zmlv",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.jaf.ex.ac3p2d3ma7zmlv",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "はやく よやく ___ よかった。 もう きっぷ が ありません。",
                "translation": "J’aurais dû réserver plus tôt. Il n’y a plus de billets.",
                "options": [
                  "すれば",
                  "しなければ",
                  "して",
                  "しよう"
                ]
              },
              "answer": "すれば",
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
            "sourceId": "jaf.ex.ekaq9nl9bn5y1o",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.jaf.ex.ekaq9nl9bn5y1o",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "インターネット",
                  "で",
                  "けんさく",
                  "しました"
                ],
                "translation": "Je l’ai cherché sur internet."
              },
              "answer": "インターネット で けんさく しました",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jaf.ex.wac731exfj81uy",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.jaf.ex.wac731exfj81uy",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jaf.stim.b1-u10-nikki",
                  "document": "post",
                  "setting": "Ayaka raconte une journée compliquée sur un réseau social.",
                  "from": "あやか",
                  "lines": [
                    "きょう は ほんとうに こまりました。",
                    "あさ、 でんしゃ の なか で スマホ を なくして しまいました。",
                    "えき で きいても、 ありませんでした。",
                    "もう ない かもしれない と おもって、 なみだ が でそう でした。",
                    "でも、 よる けいさつ から でんわ が ありました。",
                    "スマホ は つぎ の えき に あった そう です。",
                    "ほんとうに ほっと しました。"
                  ]
                },
                "question": "Qu’est-il arrivé à Ayaka le matin ?",
                "options": [
                  "Elle a perdu son smartphone dans le train.",
                  "Elle a oublié son smartphone chez elle.",
                  "Elle est arrivée en retard à la gare.",
                  "Elle s’est disputée avec un ami dans le train."
                ]
              },
              "answer": "Elle a perdu son smartphone dans le train.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "jaf.ex.uw9ru2fg38k2hw",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.jaf.ex.uw9ru2fg38k2hw",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "ふたつ の みせ を ___、 やすい ほう で かいました。",
                "translation": "J’ai comparé les deux magasins et j’ai acheté dans le moins cher.",
                "options": [
                  "くらべて",
                  "くらべる",
                  "くらべた",
                  "くらべ"
                ]
              },
              "answer": "くらべて",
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
  "de-from-fr": {
    "courseCode": "de-from-fr",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Salutations et présentations",
        "units": 17
      },
      {
        "level": "A2",
        "firstUnitTitle": "Qu’est-ce que tu as fait ce week-end ?",
        "units": 13
      },
      {
        "level": "B1",
        "firstUnitTitle": "Expériences de vie",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "def.ex.xj3o09kk6pcyh7",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.def.ex.xj3o09kk6pcyh7",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Que veut dire « wie alt bist du? » ?",
              "payload": {
                "type": "translation_choice",
                "word": "wie alt bist du?",
                "options": [
                  "quel âge as-tu ?",
                  "d’où viens-tu ?",
                  "où habites-tu ?",
                  "tu as douze points ?"
                ]
              },
              "answer": "quel âge as-tu ?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "def.ex.ta275gguot5e95",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.def.ex.ta275gguot5e95",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Das Buch ist ___.",
                "translation": "Le livre est grand.",
                "options": [
                  "groß",
                  "große",
                  "großes",
                  "klein"
                ]
              },
              "answer": "groß",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "def.ex.s8jzhl021oh0bc",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.def.ex.s8jzhl021oh0bc",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ich möchte ___.",
                "translation": "Je voudrais payer.",
                "options": [
                  "zahlen",
                  "essen",
                  "trinken"
                ]
              },
              "answer": "zahlen",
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
            "sourceId": "def.ex.o3v1bstcll0nkf",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.def.ex.o3v1bstcll0nkf",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ich nehme ___ Pullover.",
                "translation": "Je prends le pull.",
                "options": [
                  "den",
                  "der",
                  "die",
                  "das"
                ]
              },
              "answer": "den",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "def.ex.5p6ikhdscwrz4p",
            "dimension": "sentences",
            "unit": 14,
            "exercise": {
              "id": "placement.def.ex.5p6ikhdscwrz4p",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Das Buch ist ___ lang.",
                "translation": "Le livre est assez long.",
                "options": [
                  "ziemlich",
                  "sehr",
                  "ein bisschen",
                  "nicht"
                ]
              },
              "answer": "ziemlich",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "def.ex.q91gtmzl6ovjif",
            "dimension": "structures",
            "unit": 16,
            "exercise": {
              "id": "placement.def.ex.q91gtmzl6ovjif",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Im",
                  "Herbst",
                  "ist",
                  "es",
                  "oft",
                  "bewölkt"
                ],
                "translation": "En automne, c’est souvent nuageux."
              },
              "answer": "Im Herbst ist es oft bewölkt.",
              "acceptedAnswers": [
                "Es ist im Herbst oft bewölkt.",
                "Oft ist es im Herbst bewölkt."
              ],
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
            "sourceId": "def.ex.tc445vulonnmv0",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.def.ex.tc445vulonnmv0",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Letztes Jahr bin ich ins ___ gefahren.",
                "translation": "L’année dernière, je suis parti à l’étranger.",
                "options": [
                  "Ausland",
                  "Reise",
                  "Koffer",
                  "Urlaub"
                ]
              },
              "answer": "Ausland",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "def.ex.r32kd1qo0p3b5p",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.def.ex.r32kd1qo0p3b5p",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Damals",
                  "waren",
                  "wir",
                  "sehr",
                  "glücklich"
                ],
                "translation": "À l’époque, nous étions très heureux."
              },
              "answer": "Damals waren wir sehr glücklich.",
              "acceptedAnswers": [
                "Wir waren damals sehr glücklich."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "def.ex.edabc5zv6oiru0",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.def.ex.edabc5zv6oiru0",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "def.stim.a2-u6-einladung",
                  "document": "email",
                  "setting": "Sophie invite ses amis à son anniversaire.",
                  "title": "Einladung",
                  "from": "Sophie",
                  "lines": [
                    "Hallo zusammen!",
                    "Am Samstag werde ich zwanzig! Ich lade euch zu meiner Feier ein.",
                    "Wir feiern um sieben Uhr im Garten.",
                    "Bitte bringt Saft oder Wasser mit. Keine Geschenke, bitte!",
                    "Ich hole euch um halb sieben am Bahnhof ab.",
                    "Bis Samstag! Sophie"
                  ]
                },
                "question": "Qu’est-ce que les invités doivent apporter ?",
                "options": [
                  "Du jus ou de l’eau.",
                  "Un cadeau.",
                  "Un gâteau.",
                  "Rien."
                ]
              },
              "answer": "Du jus ou de l’eau.",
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
            "sourceId": "def.ex.v6u7lp3rx68j5x",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.def.ex.v6u7lp3rx68j5x",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Ich",
                  "arbeite",
                  "mehr",
                  "als",
                  "du"
                ],
                "translation": "Je travaille plus que toi."
              },
              "answer": "Ich arbeite mehr als du.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "def.ex.2pmxaluffzzk64",
            "dimension": "context",
            "unit": 11,
            "exercise": {
              "id": "placement.def.ex.2pmxaluffzzk64",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "def.stim.a2-u11-nachbarn",
                  "document": "post",
                  "setting": "Sara écrit sur un réseau social à propos de ses voisins et de son copain.",
                  "from": "Sara",
                  "lines": [
                    "Ich wohne seit drei Jahren in Berlin.",
                    "Meine Nachbarn heißen Paul und Emma. Sie sind seit zehn Jahren verheiratet.",
                    "Sie streiten sich nie und sie kochen oft zusammen. Das ist schön!",
                    "Mein Freund Tom und ich streiten uns oft. Aber zusammen sind wir sehr glücklich!"
                  ]
                },
                "question": "Comment est la relation entre Paul et Emma ?",
                "options": [
                  "Très bonne : ils ne se disputent jamais et ils cuisinent ensemble.",
                  "Ils se disputent souvent.",
                  "Ils se marient cette année.",
                  "Ils ne se connaissent pas bien."
                ]
              },
              "answer": "Très bonne : ils ne se disputent jamais et ils cuisinent ensemble.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "def.ex.e2x8e3dgzd2aqg",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.def.ex.e2x8e3dgzd2aqg",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "An deiner Stelle ___ ich mit dem Chef sprechen.",
                "translation": "À ta place, je parlerais au patron.",
                "options": [
                  "würde",
                  "werde",
                  "will",
                  "muss"
                ]
              },
              "answer": "würde",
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
            "sourceId": "def.ex.q0640oab0tmv22",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.def.ex.q0640oab0tmv22",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Wir",
                  "wandern",
                  "am",
                  "Samstag",
                  "gemeinsam",
                  "zum",
                  "See"
                ],
                "translation": "Samedi, nous faisons ensemble une randonnée jusqu’au lac."
              },
              "answer": "Wir wandern am Samstag gemeinsam zum See.",
              "acceptedAnswers": [
                "Am Samstag wandern wir gemeinsam zum See.",
                "Wir wandern gemeinsam am Samstag zum See.",
                "Gemeinsam wandern wir am Samstag zum See."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "def.ex.6atcnfpb9lviuv",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.def.ex.6atcnfpb9lviuv",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "def.stim.b1-u4-zuerich",
                  "document": "email",
                  "setting": "Laura écrit à son amie Hanna depuis Fribourg-en-Brisgau pour lui raconter un grand projet.",
                  "from": "Laura",
                  "to": "Hanna",
                  "lines": [
                    "Liebe Hanna,",
                    "ich habe vor, im Herbst nach Zürich auszuwandern!",
                    "Dort möchte ich selbstständig als Köchin arbeiten.",
                    "In der Schweiz verdient man mehr, aber das Leben ist auch teurer.",
                    "Wenn ich mehr Geld hätte, würde ich ein kleines Restaurant kaufen.",
                    "Seit einem Jahr spare ich jeden Monat.",
                    "Wenn du Lust hast, besuchst du mich im Winter, ja? Bis bald!"
                  ]
                },
                "question": "Qu’est-ce que Laura a prévu de faire cet automne ?",
                "options": [
                  "Émigrer à Zurich.",
                  "Rendre visite à Hanna.",
                  "Ouvrir un restaurant à Fribourg.",
                  "Faire le tour du monde."
                ]
              },
              "answer": "Émigrer à Zurich.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "def.ex.812k4f5hsb65to",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.def.ex.812k4f5hsb65to",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Weißt du, ___ der Kunde heute kommt?",
                "translation": "Tu sais si le client vient aujourd’hui ?",
                "options": [
                  "ob",
                  "dass",
                  "wenn",
                  "weil"
                ]
              },
              "answer": "ob",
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
            "sourceId": "def.ex.hdhzciigkecdhh",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.def.ex.hdhzciigkecdhh",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Remets les mots dans l’ordre",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Ich",
                  "bin",
                  "nicht",
                  "von",
                  "meinem",
                  "Handy",
                  "abhängig"
                ],
                "translation": "Je ne suis pas accro à mon portable."
              },
              "answer": "Ich bin nicht von meinem Handy abhängig.",
              "acceptedAnswers": [
                "Von meinem Handy bin ich nicht abhängig."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "def.ex.18yv4fw4pp8vlt",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.def.ex.18yv4fw4pp8vlt",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Lis et réponds",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "def.stim.b1-u10-schlagzeilen",
                  "document": "notice",
                  "setting": "Les titres du matin dans une appli d’actualités.",
                  "title": "Nachrichten am Morgen",
                  "lines": [
                    "Köln: Großes Fest im Park fand trotz Regen statt",
                    "München: Zug nach Wien kam drei Stunden zu spät",
                    "Hamburg: Polizei fand verlorenen Hund im Museum",
                    "Basel: Viele Leute kamen zur neuen Bäckerei am Rhein",
                    "Nachrichten am Handy: Junge Leute lesen oft nur die Schlagzeilen"
                  ]
                },
                "question": "Que s’est-il passé à Cologne ?",
                "options": [
                  "Il y a eu une grande fête dans le parc, malgré la pluie.",
                  "La fête a été annulée à cause de la pluie.",
                  "Un train est arrivé avec trois heures de retard.",
                  "La police a trouvé un chien dans le parc."
                ]
              },
              "answer": "Il y a eu une grande fête dans le parc, malgré la pluie.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "def.ex.og5mo1n30ya0bl",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.def.ex.og5mo1n30ya0bl",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complète la phrase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ wir das Fest im Juni machen?",
                "translation": "On pourrait faire la fête en juin ?",
                "options": [
                  "Könnten",
                  "Könnt",
                  "Könnte",
                  "Müssen"
                ]
              },
              "answer": "Könnten",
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
  "es-from-pt": {
    "courseCode": "es-from-pt",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Cumprimentos e apresentações",
        "units": 17
      },
      {
        "level": "A2",
        "firstUnitTitle": "O que você fez no fim de semana?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Experiências de vida",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "esp.ex.ybdsxhyhpu3rvu",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.esp.ex.ybdsxhyhpu3rvu",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "O que significa “¿cuántos años tienes?”?",
              "payload": {
                "type": "translation_choice",
                "word": "¿cuántos años tienes?",
                "options": [
                  "quantos anos você tem?",
                  "de onde você é?",
                  "qual é o seu nome?",
                  "como você está?"
                ]
              },
              "answer": "quantos anos você tem?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "esp.ex.oymty0it9akevv",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.esp.ex.oymty0it9akevv",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Mi celular es ___ y blanco.",
                "translation": "O meu celular é pequeno e branco.",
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
            "sourceId": "esp.ex.7oqaftbl41iffj",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.esp.ex.7oqaftbl41iffj",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Quisiera ___ croissants, por favor.",
                "translation": "Eu queria dois croissants, por favor.",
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
            "sourceId": "esp.ex.xy02pb31qcepsi",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.esp.ex.xy02pb31qcepsi",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "La camiseta es muy ___.",
                "translation": "A camiseta é muito cara.",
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
            "sourceId": "esp.ex.s9yq49bv20t2i9",
            "dimension": "sentences",
            "unit": 15,
            "exercise": {
              "id": "placement.esp.ex.s9yq49bv20t2i9",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "¿Cuándo es tu ___?",
                "translation": "Quando é o seu aniversário?",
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
            "sourceId": "esp.ex.6a3wv7sulzijzh",
            "dimension": "structures",
            "unit": 16,
            "exercise": {
              "id": "placement.esp.ex.6a3wv7sulzijzh",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "O mar é mais bonito do que a cidade."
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
            "sourceId": "esp.ex.036xbaxj40vb61",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.esp.ex.036xbaxj40vb61",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "¿Tienes el ___? — Sí, está en mi mochila.",
                "translation": "Você está com o passaporte? — Sim, está na minha mochila.",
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
            "sourceId": "esp.ex.qhg33tozhchfrd",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.esp.ex.qhg33tozhchfrd",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "Tenho muitas lembranças da minha infância."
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
            "sourceId": "esp.ex.bdmbm5y3qpwzcq",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.esp.ex.bdmbm5y3qpwzcq",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "esp.stim.a2-u5-noticia",
                  "document": "message",
                  "setting": "Ana escreve para o vizinho Mateo sobre algo que aconteceu na rua deles.",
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
                "question": "Como estava o tempo ontem à noite?",
                "options": [
                  "Estava chovendo muito",
                  "Estava muito quente",
                  "Estava nevando",
                  "Estava fazendo sol"
                ]
              },
              "answer": "Estava chovendo muito",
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
            "sourceId": "esp.ex.ukhgovy3vw4ylh",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.esp.ex.ukhgovy3vw4ylh",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "Minha perna dói e estou com febre."
              },
              "answer": "Me duele la pierna y tengo fiebre.",
              "acceptedAnswers": [
                "Tengo fiebre y me duele la pierna."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "esp.ex.eiltgh3tcfc2bq",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.esp.ex.eiltgh3tcfc2bq",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "esp.stim.a2-u10-facultad",
                  "document": "message",
                  "setting": "Uma mensagem de texto da Valentina (Valen) para o pai.",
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
                "question": "O que o pai dela precisa fazer para ler o e-mail?",
                "options": [
                  "Baixar o app da faculdade",
                  "Ligar para a faculdade",
                  "Trocar a senha dele",
                  "Comprar um computador novo"
                ]
              },
              "answer": "Baixar o app da faculdade",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "esp.ex.ckncnhvtbyv31t",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.esp.ex.ckncnhvtbyv31t",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Nunca nos ___. Nos llevamos muy bien.",
                "translation": "Nós nunca brigamos. Nós nos damos muito bem.",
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
            "sourceId": "esp.ex.shw92tvnjvklh6",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.esp.ex.shw92tvnjvklh6",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "Meu passatempo favorito é correr no parque."
              },
              "answer": "Mi pasatiempo favorito es correr en el parque.",
              "acceptedAnswers": [
                "Correr en el parque es mi pasatiempo favorito."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "esp.ex.bjm8pv2wcmjm8u",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.esp.ex.bjm8pv2wcmjm8u",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "esp.stim.b1-u4-cafeteria",
                  "document": "post",
                  "setting": "Tomás escreve sobre os planos dele no dia do aniversário.",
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
                "question": "O que Tomás vai saber se o projeto não der certo?",
                "options": [
                  "Que pelo menos ele tentou",
                  "Que precisa voltar para Puebla",
                  "Que precisa de mais dinheiro",
                  "Que Oaxaca foi uma má ideia"
                ]
              },
              "answer": "Que pelo menos ele tentou",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "esp.ex.kw6o4ycltlkfw8",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.esp.ex.kw6o4ycltlkfw8",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Es importante que ___ la carta antes de la fecha límite.",
                "translation": "É importante que você mande a carta antes do prazo.",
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
            "sourceId": "esp.ex.o2keheuixnsc5n",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.esp.ex.o2keheuixnsc5n",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "Eu te mando por mensagem hoje à noite."
              },
              "answer": "Te lo mando por mensaje esta noche.",
              "acceptedAnswers": [
                "Esta noche te lo mando por mensaje.",
                "Te lo mando esta noche por mensaje."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "esp.ex.3h5ct0blfqh0hc",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.esp.ex.3h5ct0blfqh0hc",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "esp.stim.b1-u10-articulo",
                  "document": "description",
                  "setting": "Uma matéria de jornal no dia seguinte à tempestade.",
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
                "question": "O que Rosa contou ao jornal?",
                "options": [
                  "Que a água chegou à cozinha dela em dez minutos",
                  "Que era a tempestade mais forte do ano",
                  "Que 300 casas têm problemas com a água",
                  "Que as escolas iam abrir na segunda"
                ]
              },
              "answer": "Que a água chegou à cozinha dela em dez minutos",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "esp.ex.4fk8x3f0bqczo8",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.esp.ex.4fk8x3f0bqczo8",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Me ___: ahora estoy de acuerdo contigo.",
                "translation": "Você me convenceu: agora concordo com você.",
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
  "fr-from-pt": {
    "courseCode": "fr-from-pt",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Cumprimentos e apresentações",
        "units": 17
      },
      {
        "level": "A2",
        "firstUnitTitle": "O que você fez no fim de semana?",
        "units": 13
      },
      {
        "level": "B1",
        "firstUnitTitle": "Experiências de vida",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "frp.ex.jhvpf3x6vn30la",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.frp.ex.jhvpf3x6vn30la",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "O que significa “tu as”?",
              "payload": {
                "type": "translation_choice",
                "word": "tu as",
                "options": [
                  "você tem",
                  "eu tenho",
                  "ele tem",
                  "você é"
                ]
              },
              "answer": "você tem",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "frp.ex.xpxlpg73vn9ph6",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.frp.ex.xpxlpg73vn9ph6",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Qu'est-ce que c'est? — ___ un téléphone.",
                "translation": "O que é isto? — É um telefone.",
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
            "sourceId": "frp.ex.w4ghrc7j51q7sw",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.frp.ex.w4ghrc7j51q7sw",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Une bouteille de ___, s'il vous plaît.",
                "translation": "Uma garrafa de vinho, por favor.",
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
            "sourceId": "frp.ex.yy8d6ub6e83xuz",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.frp.ex.yy8d6ub6e83xuz",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Tu as ___ de frères?",
                "translation": "Quantos irmãos você tem?",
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
            "sourceId": "frp.ex.5la8rf42i7qj00",
            "dimension": "sentences",
            "unit": 15,
            "exercise": {
              "id": "placement.frp.ex.5la8rf42i7qj00",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Le 21 ___, c'est la Fête de la musique.",
                "translation": "O dia 21 de junho é a Festa da Música.",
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
            "sourceId": "frp.ex.858g6pcjrksoiu",
            "dimension": "structures",
            "unit": 16,
            "exercise": {
              "id": "placement.frp.ex.858g6pcjrksoiu",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "O mar é bonito no verão."
              },
              "answer": "La mer est belle en été.",
              "acceptedAnswers": [
                "En été la mer est belle.",
                "La mer en été est belle."
              ],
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
            "sourceId": "frp.ex.h0wdx4z7o5297g",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.frp.ex.h0wdx4z7o5297g",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Le train est arrivé ___.",
                "translation": "O trem chegou na hora.",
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
            "sourceId": "frp.ex.3odl3p16w4k7os",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.frp.ex.3odl3p16w4k7os",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "Normalmente, a gente brincava no jardim."
              },
              "answer": "D'habitude on jouait dans le jardin.",
              "acceptedAnswers": [
                "On jouait dans le jardin d'habitude.",
                "On jouait d'habitude dans le jardin."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "frp.ex.izl8cd63he1noj",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.frp.ex.izl8cd63he1noj",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "frp.stim.a2-u6-invitation",
                  "document": "message",
                  "setting": "Chloé escreve para os amigos na quinta.",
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
                "question": "Quando é a festa da Chloé?",
                "options": [
                  "No sábado às oito, daqui a dois dias.",
                  "Na quinta à noite.",
                  "Daqui a duas semanas.",
                  "No domingo à tarde."
                ]
              },
              "answer": "No sábado às oito, daqui a dois dias.",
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
            "sourceId": "frp.ex.8npx9hhfnb4nu3",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.frp.ex.8npx9hhfnb4nu3",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "Vou levar dois para o meu irmão."
              },
              "answer": "J'en prends deux pour mon frère.",
              "acceptedAnswers": [
                "Pour mon frère j'en prends deux."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "frp.ex.phqm63iodkc56c",
            "dimension": "context",
            "unit": 11,
            "exercise": {
              "id": "placement.frp.ex.phqm63iodkc56c",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "frp.stim.a2-u11-post",
                  "document": "post",
                  "setting": "Camille conta como são os fins de semana dela numa rede social.",
                  "from": "Camille",
                  "lines": [
                    "Le samedi, je vais à la plage avec ma copine Julie, qui habite à Nice.",
                    "On y va en bus.",
                    "Le soir, on regarde parfois un film qu'on aime.",
                    "Le dimanche, je me réveille tard et je vais chez mes parents.",
                    "J'y vais à vélo: ils n'habitent pas loin."
                  ]
                },
                "question": "Onde Julie mora?",
                "options": [
                  "Em Nice.",
                  "Em Lyon.",
                  "Com Camille.",
                  "Perto dos pais de Camille."
                ]
              },
              "answer": "Em Nice.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "frp.ex.rexndame2139iu",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.frp.ex.rexndame2139iu",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Hugo ___ qu'il est malade.",
                "translation": "Hugo diz que está doente.",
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
            "sourceId": "frp.ex.c5yt5vqsk2ya5b",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.frp.ex.c5yt5vqsk2ya5b",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "Continuo pintando aos domingos."
              },
              "answer": "Je continue à peindre le dimanche.",
              "acceptedAnswers": [
                "Le dimanche je continue à peindre."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "frp.ex.wj7h4p1lys4wvo",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.frp.ex.wj7h4p1lys4wvo",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "frp.stim.b1-u6-cinq-choses",
                  "document": "post",
                  "setting": "Uma blogueira de viagens dá dicas para visitar a França.",
                  "title": "Cinq choses à ne pas faire en France",
                  "lines": [
                    "N'entre pas dans un magasin sans dire bonjour: pour les Français, c'est très impoli.",
                    "Ne fais pas la bise à ton patron le premier jour: dis bonjour, c'est plus poli.",
                    "Au restaurant, ne pars pas après le dessert: prends un café et parle avec tes amis.",
                    "Le dimanche, beaucoup de magasins sont fermés: fais tes courses le samedi.",
                    "Le lundi, beaucoup de musées sont fermés: regarde en ligne avant d'y aller."
                  ]
                },
                "question": "Segundo a publicação, o que você não deve fazer ao entrar numa loja?",
                "options": [
                  "Entrar sem dizer bonjour.",
                  "Falar em inglês.",
                  "Pagar com cartão.",
                  "Entrar com uma mala."
                ]
              },
              "answer": "Entrar sem dizer bonjour.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "frp.ex.fm4tvxvtpeu8yk",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.frp.ex.fm4tvxvtpeu8yk",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Il faut que tu ___ une lettre en anglais.",
                "translation": "É necessário que você escreva uma carta em inglês.",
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
            "sourceId": "frp.ex.9rvhxhndym86a1",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.frp.ex.9rvhxhndym86a1",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Je",
                  "le",
                  "lui",
                  "envoie",
                  "demain"
                ],
                "translation": "Eu mando para ele amanhã."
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
            "sourceId": "frp.ex.quygmu9x84c8v4",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.frp.ex.quygmu9x84c8v4",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "frp.stim.b1-u10-titres",
                  "document": "notice",
                  "setting": "As manchetes da manhã num app de notícias.",
                  "title": "Les informations du jour",
                  "lines": [
                    "Bretagne: une tempête arrive sur la côte cette nuit",
                    "Lyon: incendie dans une usine, personne n'est blessé",
                    "Le gouvernement annonce des trains moins chers",
                    "Foot: Marseille gagne à Paris",
                    "Météo: il fera très chaud demain à Nice"
                  ]
                },
                "question": "Como vai estar o tempo amanhã em Nice?",
                "options": [
                  "Vai fazer muito calor.",
                  "Vai chover.",
                  "Vai ter uma tempestade.",
                  "Vai fazer frio."
                ]
              },
              "answer": "Vai fazer muito calor.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "frp.ex.h3gc2p0g7ia75s",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.frp.ex.h3gc2p0g7ia75s",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Tu m'as ___: maintenant, je suis d'accord avec toi.",
                "translation": "Você me convenceu: agora eu concordo com você.",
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
  "it-from-pt": {
    "courseCode": "it-from-pt",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Cumprimentos e apresentações",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "O que você fez no fim de semana?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Experiências de vida",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "itp.ex.3pzs0mhubkiau6",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.itp.ex.3pzs0mhubkiau6",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "O que significa “hai”?",
              "payload": {
                "type": "translation_choice",
                "word": "hai",
                "options": [
                  "você tem",
                  "tenho",
                  "tem",
                  "você é"
                ]
              },
              "answer": "você tem",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "itp.ex.8935mhtkkod5p6",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.itp.ex.8935mhtkkod5p6",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "La penna è ___.",
                "translation": "A caneta é vermelha.",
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
            "sourceId": "itp.ex.dramlz2hqbxcj5",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.itp.ex.dramlz2hqbxcj5",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Un ___, per favore.",
                "translation": "Um chá, por favor.",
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
            "sourceId": "itp.ex.m0i4kdf4y70zuz",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.itp.ex.m0i4kdf4y70zuz",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Oggi non ___, domani sì.",
                "translation": "Hoje eu não posso, amanhã sim.",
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
            "sourceId": "itp.ex.c8t083vso9d1jr",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.itp.ex.c8t083vso9d1jr",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Mio fratello è ___ in un negozio.",
                "translation": "Meu irmão é vendedor em uma loja.",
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
            "sourceId": "itp.ex.tzbdggwn0nq1s8",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.itp.ex.tzbdggwn0nq1s8",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Il",
                  "primo",
                  "maggio",
                  "è",
                  "festa"
                ],
                "translation": "O dia primeiro de maio é feriado."
              },
              "answer": "Il primo maggio è festa.",
              "acceptedAnswers": [
                "È festa il primo maggio."
              ],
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
            "sourceId": "itp.ex.w3rljwudttze6z",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.itp.ex.w3rljwudttze6z",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Sono ___ sul treno a Milano.",
                "translation": "Subi no trem em Milão.",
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
            "sourceId": "itp.ex.isckw81z2p7f82",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.itp.ex.isckw81z2p7f82",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "Quando eu era criança, brincava sempre na praça."
              },
              "answer": "Da bambino giocavo sempre in piazza.",
              "acceptedAnswers": [
                "Giocavo sempre in piazza da bambino."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "itp.ex.or31fjeknsn2ud",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.itp.ex.or31fjeknsn2ud",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "itp.stim.a2-u5-imbarazzo",
                  "document": "post",
                  "setting": "O Giorgio conta nas redes sociais um momento constrangedor.",
                  "from": "Giorgio",
                  "title": "Che figura!",
                  "lines": [
                    "Ieri mattina pioveva e io ero in ritardo.",
                    "Mentre correvo verso l’ufficio, sono caduto davanti a tutti i colleghi!",
                    "Ero così imbarazzato… Ma un collega mi ha aiutato e poi abbiamo riso insieme."
                  ]
                },
                "question": "O que aconteceu com o Giorgio?",
                "options": [
                  "Caiu na frente dos colegas de trabalho",
                  "Chegou atrasado e levou bronca",
                  "Perdeu a carteira",
                  "Se molhou com a chuva"
                ]
              },
              "answer": "Caiu na frente dos colegas de trabalho",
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
            "sourceId": "itp.ex.5tr8ag880an9ny",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.itp.ex.5tr8ag880an9ny",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Bevi",
                  "molta",
                  "acqua",
                  "e",
                  "riposati"
                ],
                "translation": "Bebe muita água e descansa."
              },
              "answer": "Bevi molta acqua e riposati.",
              "acceptedAnswers": [
                "Riposati e bevi molta acqua."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "itp.ex.pud6rwi2gf2ejh",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.itp.ex.pud6rwi2gf2ejh",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "itp.stim.a2-u10-chat",
                  "document": "message",
                  "setting": "O grupo da família, no dia do aniversário da avó.",
                  "title": "Famiglia ❤️",
                  "lines": [
                    "Mamma: Avete scritto alla nonna per il suo compleanno?",
                    "Paolo: Sì, le ho mandato un messaggio stamattina.",
                    "Anna: Io la chiamo stasera, con una videochiamata!",
                    "Mamma: Bravi! E al nonno? Gli scrivete anche voi?"
                  ]
                },
                "question": "O que o Paolo fez no aniversário da avó?",
                "options": [
                  "Mandou uma mensagem para ela de manhã",
                  "Ligou para ela",
                  "Fez uma videochamada com ela",
                  "Nada ainda"
                ]
              },
              "answer": "Mandou uma mensagem para ela de manhã",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "itp.ex.aor92vbo7ohews",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.itp.ex.aor92vbo7ohews",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Vai in palestra? — Sì, ___ vado ogni giorno.",
                "translation": "Você vai à academia? — Vou, vou lá todos os dias.",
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
            "sourceId": "itp.ex.geyn5xdvtp1o2l",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.itp.ex.geyn5xdvtp1o2l",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "In",
                  "palestra",
                  "mi",
                  "annoio",
                  "troppo"
                ],
                "translation": "Na academia eu fico entediado demais."
              },
              "answer": "In palestra mi annoio troppo.",
              "acceptedAnswers": [
                "Mi annoio troppo in palestra."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "itp.ex.lnz6zj5wm8oady",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.itp.ex.lnz6zj5wm8oady",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "itp.stim.b1-u4-sogni",
                  "document": "post",
                  "setting": "Giorgia, uma moça de Bolonha, publica seus planos para os próximos anos.",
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
                "question": "O que Giorgia gostaria de fazer no futuro, além do restaurante?",
                "options": [
                  "Escrever um livro de receitas",
                  "Abrir uma escola de culinária",
                  "Mudar-se para outra cidade",
                  "Trabalhar num hotel"
                ]
              },
              "answer": "Escrever um livro de receitas",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "itp.ex.t2w8sd1zi55ubz",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.itp.ex.t2w8sd1zi55ubz",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ signora, Le scrivo per candidarmi.",
                "translation": "Prezada senhora, eu lhe escrevo para me candidatar.",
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
            "sourceId": "itp.ex.9nklcw92u514p0",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.itp.ex.9nklcw92u514p0",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "Esta é a pessoa com quem eu falo todos os dias."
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
            "sourceId": "itp.ex.njdkg8l753mxn1",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.itp.ex.njdkg8l753mxn1",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "itp.stim.b1-u10-titoli",
                  "document": "notice",
                  "setting": "A página inicial de um jornal on-line mostra as manchetes do dia.",
                  "title": "I titoli di oggi",
                  "lines": [
                    "Alluvione in Romagna: il governo annuncia aiuti per le famiglie.",
                    "Milano: da lunedì i biglietti dell’autobus costano di più.",
                    "Calcio: il Napoli vince a Torino e resta primo.",
                    "Meteo: secondo gli esperti, nel fine settimana arriva il caldo.",
                    "Cultura: a Venezia apre una mostra su Tiziano."
                  ]
                },
                "question": "O que muda em Milão a partir de segunda-feira?",
                "options": [
                  "As passagens de ônibus ficam mais caras",
                  "Os ônibus ficam de graça",
                  "Abre uma exposição nova",
                  "Vai ter pancadas de chuva o fim de semana todo"
                ]
              },
              "answer": "As passagens de ônibus ficam mais caras",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "itp.ex.x3idkdodah59vo",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.itp.ex.x3idkdodah59vo",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Non mi fido ___ lui.",
                "translation": "Não confio nele.",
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
  "zh-from-pt": {
    "courseCode": "zh-from-pt",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Tons e cumprimentos",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "O que você fez no fim de semana?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Experiências de vida",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "zhp.ex.1pgqtnmhqilupc",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.zhp.ex.1pgqtnmhqilupc",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "O que significa “多大”?",
              "payload": {
                "type": "translation_choice",
                "word": "多大",
                "options": [
                  "que idade?",
                  "qual?",
                  "quantos?",
                  "este ano"
                ]
              },
              "answer": "que idade?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhp.ex.1wag49xfxm8i0f",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.zhp.ex.1wag49xfxm8i0f",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "这是___的电脑？",
                "translation": "De quem é este computador?",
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
            "sourceId": "zhp.ex.0mh5ygwidwgugc",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.zhp.ex.0mh5ygwidwgugc",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "这个苹果很___。",
                "translation": "Esta maçã é muito gostosa.",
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
            "sourceId": "zhp.ex.onmggef6khlp1h",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zhp.ex.onmggef6khlp1h",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "她___漂亮。",
                "translation": "Ela é muito bonita.",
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
            "sourceId": "zhp.ex.sh4kx5f76drf3l",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.zhp.ex.sh4kx5f76drf3l",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "她是我的___，我们都是大学生。",
                "translation": "Ela é minha colega de classe; nós duas somos universitárias.",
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
            "sourceId": "zhp.ex.rinhuewghi59ty",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.zhp.ex.rinhuewghi59ty",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "Meu aniversário é dia 8 de maio."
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
            "sourceId": "zhp.ex.wvevjo9leea3m2",
            "dimension": "sentences",
            "unit": 3,
            "exercise": {
              "id": "placement.zhp.ex.wvevjo9leea3m2",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "我不能吃___的。",
                "translation": "Eu não posso comer coisas picantes.",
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
            "sourceId": "zhp.ex.zb61s2ngx361t4",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.zhp.ex.zb61s2ngx361t4",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "我",
                  "晚上",
                  "给",
                  "你",
                  "打电话"
                ],
                "translation": "À noite eu ligo para você."
              },
              "answer": "我晚上给你打电话。",
              "acceptedAnswers": [
                "晚上我给你打电话。"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhp.ex.jybuzkmwyxk5el",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.zhp.ex.jybuzkmwyxk5el",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhp.stim.a2-u5-qingjia",
                  "document": "message",
                  "setting": "Anna escreve para o professor dela.",
                  "from": "安娜",
                  "to": "陈老师",
                  "lines": [
                    "陈老师，您好！",
                    "我生病了，发烧，今天不能来学校。",
                    "对不起！"
                  ]
                },
                "question": "Por que Anna não vai à escola?",
                "options": [
                  "Ficou doente e está com febre",
                  "Está com dor de barriga",
                  "Tem que trabalhar",
                  "Perdeu a hora"
                ]
              },
              "answer": "Ficou doente e está com febre",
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
            "sourceId": "zhp.ex.77eleyvqx199uy",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.zhp.ex.77eleyvqx199uy",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "Te mandei as fotos."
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
            "sourceId": "zhp.ex.k1mpoxd9kze83i",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.zhp.ex.k1mpoxd9kze83i",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhp.stim.a2-u10-jiehun",
                  "document": "post",
                  "setting": "Wang Ming conta uma novidade da família.",
                  "from": "王明",
                  "lines": [
                    "我姐姐下个月结婚！",
                    "她的男朋友是我们的邻居。",
                    "他们是小的时候认识的。",
                    "我们都很高兴！"
                  ]
                },
                "question": "Quem vai se casar no mês que vem?",
                "options": [
                  "A irmã mais velha de Wang Ming",
                  "Wang Ming",
                  "A vizinha de Wang Ming",
                  "O irmão de Wang Ming"
                ]
              },
              "answer": "A irmã mais velha de Wang Ming",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhp.ex.fdt6q9ewvbc8w1",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zhp.ex.fdt6q9ewvbc8w1",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "先写作业，___玩游戏。",
                "translation": "Primeiro faça a lição de casa e depois jogue.",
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
            "sourceId": "zhp.ex.sgf2jn53hupiek",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.zhp.ex.sgf2jn53hupiek",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "A vovó dança na praça todas as noites."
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
            "sourceId": "zhp.ex.uxwl5gwt79tz77",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.zhp.ex.uxwl5gwt79tz77",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhp.stim.b1-u4-xinnian",
                  "document": "post",
                  "setting": "Mark publica as suas resoluções de ano novo.",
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
                "question": "Para que Mark quer estudar muito chinês?",
                "options": [
                  "Para ir estudar na China",
                  "Para trabalhar em uma cafeteria",
                  "Para se mudar para Shenzhen",
                  "Para ler o jornal"
                ]
              },
              "answer": "Para ir estudar na China",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhp.ex.axuv68o5lzr3a7",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.zhp.ex.axuv68o5lzr3a7",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___的张经理：您好！",
                "translation": "Prezada gerente Zhang: bom dia!",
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
            "sourceId": "zhp.ex.mwwkz5xxn69m2h",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.zhp.ex.mwwkz5xxn69m2h",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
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
                "translation": "O celular ficou sem bateria."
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
            "sourceId": "zhp.ex.87vdts2z0t69ma",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.zhp.ex.87vdts2z0t69ma",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhp.stim.b1-u10-kaihui",
                  "document": "message",
                  "setting": "Lin Xiaoyu resume para os colegas o que o professor disse na reunião.",
                  "from": "林小雨",
                  "lines": [
                    "大家好！今天开会的时候，陈老师说下个星期一要考试。",
                    "他告诉我们，考试以前要多看书。",
                    "老师问大家有没有问题。",
                    "他还让我们星期五以前把作业发给他。",
                    "听说这次考试是一个小时。"
                  ]
                },
                "question": "O que o professor Chen pediu a eles?",
                "options": [
                  "Mandar a lição de casa para ele antes de sexta",
                  "Vir no sábado",
                  "Ler o jornal",
                  "Não fazer perguntas"
                ]
              },
              "answer": "Mandar a lição de casa para ele antes de sexta",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhp.ex.tvt2lzqoedb20c",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zhp.ex.tvt2lzqoedb20c",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "他太忙了，___早饭都没吃。",
                "translation": "Ele estava tão ocupado que nem tomou café da manhã.",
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
  "de-from-pt": {
    "courseCode": "de-from-pt",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Cumprimentos e apresentações",
        "units": 17
      },
      {
        "level": "A2",
        "firstUnitTitle": "O que você fez no fim de semana?",
        "units": 13
      },
      {
        "level": "B1",
        "firstUnitTitle": "Experiências de vida",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "dep.ex.9y8mtb7k5nulx3",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.dep.ex.9y8mtb7k5nulx3",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "O que significa “wie alt bist du?”?",
              "payload": {
                "type": "translation_choice",
                "word": "wie alt bist du?",
                "options": [
                  "quantos anos você tem?",
                  "de onde você é?",
                  "onde você mora?",
                  "você tem doze pontos?"
                ]
              },
              "answer": "quantos anos você tem?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "dep.ex.tz07pu5wnaxtbi",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.dep.ex.tz07pu5wnaxtbi",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Das Buch ist ___.",
                "translation": "O livro é grande.",
                "options": [
                  "groß",
                  "große",
                  "großes",
                  "klein"
                ]
              },
              "answer": "groß",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "dep.ex.uh0d1rhp1nwowc",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.dep.ex.uh0d1rhp1nwowc",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ich möchte ___.",
                "translation": "Eu gostaria de pagar.",
                "options": [
                  "zahlen",
                  "essen",
                  "trinken"
                ]
              },
              "answer": "zahlen",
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
            "sourceId": "dep.ex.znd9u72fxfoen6",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.dep.ex.znd9u72fxfoen6",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ich nehme ___ Pullover.",
                "translation": "Vou levar o suéter.",
                "options": [
                  "den",
                  "der",
                  "die",
                  "das"
                ]
              },
              "answer": "den",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "dep.ex.4mfpd393ogsb3h",
            "dimension": "sentences",
            "unit": 14,
            "exercise": {
              "id": "placement.dep.ex.4mfpd393ogsb3h",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Das Buch ist ___ lang.",
                "translation": "O livro é bastante longo.",
                "options": [
                  "ziemlich",
                  "sehr",
                  "ein bisschen",
                  "nicht"
                ]
              },
              "answer": "ziemlich",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "dep.ex.xpd0pcauglpu99",
            "dimension": "structures",
            "unit": 16,
            "exercise": {
              "id": "placement.dep.ex.xpd0pcauglpu99",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Im",
                  "Herbst",
                  "ist",
                  "es",
                  "oft",
                  "bewölkt"
                ],
                "translation": "No outono costuma estar nublado."
              },
              "answer": "Im Herbst ist es oft bewölkt.",
              "acceptedAnswers": [
                "Es ist im Herbst oft bewölkt.",
                "Oft ist es im Herbst bewölkt."
              ],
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
            "sourceId": "dep.ex.a4v0xkmqsqkxf3",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.dep.ex.a4v0xkmqsqkxf3",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Letztes Jahr bin ich ins ___ gefahren.",
                "translation": "No ano passado eu viajei para o exterior.",
                "options": [
                  "Ausland",
                  "Reise",
                  "Koffer",
                  "Urlaub"
                ]
              },
              "answer": "Ausland",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "dep.ex.eva2zl7vmxiioi",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.dep.ex.eva2zl7vmxiioi",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Damals",
                  "waren",
                  "wir",
                  "sehr",
                  "glücklich"
                ],
                "translation": "Naquela época, nós éramos muito felizes."
              },
              "answer": "Damals waren wir sehr glücklich.",
              "acceptedAnswers": [
                "Wir waren damals sehr glücklich."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "dep.ex.d27zc7yctuqqxi",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.dep.ex.d27zc7yctuqqxi",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "dep.stim.a2-u6-einladung",
                  "document": "email",
                  "setting": "Sophie convida os amigos para o aniversário dela.",
                  "title": "Einladung",
                  "from": "Sophie",
                  "lines": [
                    "Hallo zusammen!",
                    "Am Samstag werde ich zwanzig! Ich lade euch zu meiner Feier ein.",
                    "Wir feiern um sieben Uhr im Garten.",
                    "Bitte bringt Saft oder Wasser mit. Keine Geschenke, bitte!",
                    "Ich hole euch um halb sieben am Bahnhof ab.",
                    "Bis Samstag! Sophie"
                  ]
                },
                "question": "O que os convidados têm que levar?",
                "options": [
                  "Suco ou água.",
                  "Um presente.",
                  "Um bolo.",
                  "Nada."
                ]
              },
              "answer": "Suco ou água.",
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
            "sourceId": "dep.ex.cq8yd7j441eod9",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.dep.ex.cq8yd7j441eod9",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Ich",
                  "arbeite",
                  "mehr",
                  "als",
                  "du"
                ],
                "translation": "Eu trabalho mais que você."
              },
              "answer": "Ich arbeite mehr als du.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "dep.ex.o0jzz7fxdh2lxo",
            "dimension": "context",
            "unit": 11,
            "exercise": {
              "id": "placement.dep.ex.o0jzz7fxdh2lxo",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "dep.stim.a2-u11-nachbarn",
                  "document": "post",
                  "setting": "Sara escreve numa rede social sobre os vizinhos e o namorado.",
                  "from": "Sara",
                  "lines": [
                    "Ich wohne seit drei Jahren in Berlin.",
                    "Meine Nachbarn heißen Paul und Emma. Sie sind seit zehn Jahren verheiratet.",
                    "Sie streiten sich nie und sie kochen oft zusammen. Das ist schön!",
                    "Mein Freund Tom und ich streiten uns oft. Aber zusammen sind wir sehr glücklich!"
                  ]
                },
                "question": "Como é o relacionamento de Paul e Emma?",
                "options": [
                  "Muito bom: eles nunca brigam e cozinham juntos.",
                  "Eles brigam com frequência.",
                  "Eles vão se casar este ano.",
                  "Eles não se conhecem bem."
                ]
              },
              "answer": "Muito bom: eles nunca brigam e cozinham juntos.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "dep.ex.0jjphh1he3kjdn",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.dep.ex.0jjphh1he3kjdn",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "An deiner Stelle ___ ich mit dem Chef sprechen.",
                "translation": "No seu lugar, eu falaria com o chefe.",
                "options": [
                  "würde",
                  "werde",
                  "will",
                  "muss"
                ]
              },
              "answer": "würde",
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
            "sourceId": "dep.ex.r8a4oma1cvf3fq",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.dep.ex.r8a4oma1cvf3fq",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Wir",
                  "wandern",
                  "am",
                  "Samstag",
                  "gemeinsam",
                  "zum",
                  "See"
                ],
                "translation": "No sábado nós fazemos trilha juntos até o lago."
              },
              "answer": "Wir wandern am Samstag gemeinsam zum See.",
              "acceptedAnswers": [
                "Am Samstag wandern wir gemeinsam zum See.",
                "Wir wandern gemeinsam am Samstag zum See.",
                "Gemeinsam wandern wir am Samstag zum See."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "dep.ex.q8gc2hc31p9cff",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.dep.ex.q8gc2hc31p9cff",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "dep.stim.b1-u4-zuerich",
                  "document": "email",
                  "setting": "Laura escreve de Friburgo para a amiga Hanna para contar um grande plano.",
                  "from": "Laura",
                  "to": "Hanna",
                  "lines": [
                    "Liebe Hanna,",
                    "ich habe vor, im Herbst nach Zürich auszuwandern!",
                    "Dort möchte ich selbstständig als Köchin arbeiten.",
                    "In der Schweiz verdient man mehr, aber das Leben ist auch teurer.",
                    "Wenn ich mehr Geld hätte, würde ich ein kleines Restaurant kaufen.",
                    "Seit einem Jahr spare ich jeden Monat.",
                    "Wenn du Lust hast, besuchst du mich im Winter, ja? Bis bald!"
                  ]
                },
                "question": "O que Laura pretende fazer no outono?",
                "options": [
                  "Emigrar para Zurique.",
                  "Visitar Hanna.",
                  "Abrir um restaurante em Friburgo.",
                  "Dar a volta ao mundo."
                ]
              },
              "answer": "Emigrar para Zurique.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "dep.ex.khlzmpu0omudvc",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.dep.ex.khlzmpu0omudvc",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Weißt du, ___ der Kunde heute kommt?",
                "translation": "Você sabe se o cliente vem hoje?",
                "options": [
                  "ob",
                  "dass",
                  "wenn",
                  "weil"
                ]
              },
              "answer": "ob",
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
            "sourceId": "dep.ex.ipvx89bnsf1e8n",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.dep.ex.ipvx89bnsf1e8n",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Ich",
                  "bin",
                  "nicht",
                  "von",
                  "meinem",
                  "Handy",
                  "abhängig"
                ],
                "translation": "Não sou dependente do meu celular."
              },
              "answer": "Ich bin nicht von meinem Handy abhängig.",
              "acceptedAnswers": [
                "Von meinem Handy bin ich nicht abhängig."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "dep.ex.r38y7122g4x1b2",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.dep.ex.r38y7122g4x1b2",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "dep.stim.b1-u10-schlagzeilen",
                  "document": "notice",
                  "setting": "As manchetes da manhã num app de notícias.",
                  "title": "Nachrichten am Morgen",
                  "lines": [
                    "Köln: Großes Fest im Park fand trotz Regen statt",
                    "München: Zug nach Wien kam drei Stunden zu spät",
                    "Hamburg: Polizei fand verlorenen Hund im Museum",
                    "Basel: Viele Leute kamen zur neuen Bäckerei am Rhein",
                    "Nachrichten am Handy: Junge Leute lesen oft nur die Schlagzeilen"
                  ]
                },
                "question": "O que aconteceu em Colônia?",
                "options": [
                  "Houve uma grande festa no parque, mesmo com chuva.",
                  "A festa não aconteceu por causa da chuva.",
                  "Um trem chegou três horas atrasado.",
                  "A polícia encontrou um cachorro no parque."
                ]
              },
              "answer": "Houve uma grande festa no parque, mesmo com chuva.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "dep.ex.kt2o2sg0jhdesi",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.dep.ex.kt2o2sg0jhdesi",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ wir das Fest im Juni machen?",
                "translation": "Poderíamos fazer a festa em junho?",
                "options": [
                  "Könnten",
                  "Könnt",
                  "Könnte",
                  "Müssen"
                ]
              },
              "answer": "Könnten",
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
  "ja-from-pt": {
    "courseCode": "ja-from-pt",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Cumprimentos e apresentações",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "O que você está fazendo?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Lembranças da infância",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "jpt.ex.ur18tvlenl19a0",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.jpt.ex.ur18tvlenl19a0",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "O que significa “なんさい”?",
              "payload": {
                "type": "translation_choice",
                "word": "なんさい",
                "options": [
                  "quantos anos?",
                  "de onde?",
                  "mil",
                  "cem"
                ]
              },
              "answer": "quantos anos?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "jpt.ex.lrx2v47e1ybxww",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.jpt.ex.lrx2v47e1ybxww",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "あに ___ います。",
                "translation": "Tenho um irmão mais velho.",
                "options": [
                  "が",
                  "と",
                  "の",
                  "か"
                ]
              },
              "answer": "が",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jpt.ex.4qb1rmhjw9qymn",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.jpt.ex.4qb1rmhjw9qymn",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ 12時 に さかな を 食べます。",
                "translation": "Ao meio-dia, às doze, eu como peixe.",
                "options": [
                  "ひる",
                  "よる",
                  "あさ",
                  "いま"
                ]
              },
              "answer": "ひる",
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
            "sourceId": "jpt.ex.d5a51402ep7rgp",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.jpt.ex.d5a51402ep7rgp",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "この ラーメン は ___ おいしくない です。",
                "translation": "Este lámen não é muito gostoso.",
                "options": [
                  "あまり",
                  "とても",
                  "でも",
                  "も"
                ]
              },
              "answer": "あまり",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jpt.ex.ycm39ost40pnsy",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.jpt.ex.ycm39ost40pnsy",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "すみません、 どようび は ちょっと ___ です。",
                "translation": "Desculpe, no sábado eu estou um pouco ocupado.",
                "options": [
                  "いそがしい",
                  "ひま",
                  "いっしょに",
                  "しゅうまつ"
                ]
              },
              "answer": "いそがしい",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jpt.ex.hxfvoeajhtjiec",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.jpt.ex.hxfvoeajhtjiec",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "えき",
                  "まで",
                  "どうやって",
                  "行きます",
                  "か"
                ],
                "translation": "Como eu chego até a estação?"
              },
              "answer": "えき まで どうやって 行きます か",
              "acceptedAnswers": [
                "どうやって えき まで 行きます か"
              ],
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
            "sourceId": "jpt.ex.74u4x86b15hbe4",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.jpt.ex.74u4x86b15hbe4",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "ここ で たばこ は ___ です。",
                "translation": "Aqui não é permitido cigarro.",
                "options": [
                  "だめ",
                  "すき",
                  "しずか",
                  "ゆうめい"
                ]
              },
              "answer": "だめ",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jpt.ex.yncs01cbxpjfmt",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.jpt.ex.yncs01cbxpjfmt",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "おてら",
                  "に",
                  "2かい",
                  "行きました"
                ],
                "translation": "Fui duas vezes ao templo."
              },
              "answer": "おてら に 2かい 行きました",
              "acceptedAnswers": [
                "2かい おてら に 行きました"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jpt.ex.qq89bbk4ljh5ko",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.jpt.ex.qq89bbk4ljh5ko",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jpt.stim.a2-u5-heya",
                  "document": "message",
                  "setting": "ルイス procura onde morar e escreve para アナ sobre os quartos que viu.",
                  "from": "ルイス",
                  "to": "アナ",
                  "lines": [
                    "アナ さん、きょう へや を 見ました。",
                    "えき の ちかく の へや は せまい です。",
                    "こうえん の となり の へや は ひろくて しずか です。でも えき から とおい です。",
                    "まち の なか の へや が いちばん たかい です。",
                    "わたし は こうえん の となり の へや が いちばん すき です。"
                  ]
                },
                "question": "Como é o quarto perto da estação?",
                "options": [
                  "É estreito.",
                  "É amplo e tranquilo.",
                  "É o mais caro.",
                  "Fica longe da estação."
                ]
              },
              "answer": "É estreito.",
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
            "sourceId": "jpt.ex.0j51nr1h9tb02o",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.jpt.ex.0j51nr1h9tb02o",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "デザート",
                  "を",
                  "ふたつ",
                  "おねがいします"
                ],
                "translation": "Duas sobremesas, por favor."
              },
              "answer": "デザート を ふたつ おねがいします",
              "acceptedAnswers": [
                "ふたつ デザート を おねがいします"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jpt.ex.l4u0jgjw31dpya",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.jpt.ex.l4u0jgjw31dpya",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jpt.stim.a2-u10-kuruma",
                  "document": "post",
                  "setting": "Yui conta numa rede social o que acha do carro e da bicicleta.",
                  "from": "ゆい",
                  "lines": [
                    "わたし の まち は えき から とおい です。",
                    "バス も あまり 来ない ので、 くるま が ひつよう です。",
                    "でも、 ともだち の けんた さん は くるま に はんたい です。",
                    "けんた さん は じてんしゃ の ほう が いい と おもって います。",
                    "でも、 ふゆ は さむい ので、 わたし は じてんしゃ に はんたい です。",
                    "どう おもいます か？"
                  ]
                },
                "question": "Por que a Yui precisa de um carro?",
                "options": [
                  "Porque a estação fica longe e quase não passa ônibus.",
                  "Porque os trens são caros.",
                  "Porque ela trabalha em outra cidade.",
                  "Porque ela não gosta de caminhar."
                ]
              },
              "answer": "Porque a estação fica longe e quase não passa ônibus.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "jpt.ex.h15tosghbd0xrl",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.jpt.ex.h15tosghbd0xrl",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "いっしょに 行きません か？ — すみません、 あした は ___…",
                "translation": "Vamos juntos? — Desculpe, amanhã é meio…",
                "options": [
                  "ちょっと",
                  "とても",
                  "よく",
                  "いつも"
                ]
              },
              "answer": "ちょっと",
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
            "sourceId": "jpt.ex.fy2puckuqu31la",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.jpt.ex.fy2puckuqu31la",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "すこしずつ",
                  "日本語",
                  "が",
                  "はなせる",
                  "よう",
                  "に",
                  "なりました"
                ],
                "translation": "Pouco a pouco, passei a conseguir falar japonês."
              },
              "answer": "すこしずつ 日本語 が はなせる よう に なりました",
              "acceptedAnswers": [
                "日本語 が すこしずつ はなせる よう に なりました"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jpt.ex.r68l4yzprxavx7",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.jpt.ex.r68l4yzprxavx7",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jpt.stim.b1-u4-shutchou",
                  "document": "schedule",
                  "setting": "Luis anota na agenda uma viagem a trabalho para Fukuoka.",
                  "title": "しゅっちょう の よてい",
                  "lines": [
                    "げつようび、 あさ 8時 の ひこうき で 福岡 へ 行きます。",
                    "2時 から おきゃくさん の かいしゃ で 会議 が あります。",
                    "よる は おきゃくさん と いっしょに ごはん を 食べます。",
                    "かようび、 10時 に 東京 に かえります。",
                    "かえった あと で、 じょうし に しゅっちょう の ほうこく を しなければ なりません。",
                    "しゅっちょう の しりょう は すいようび まで に だします。"
                  ]
                },
                "question": "Como o Luis viaja para Fukuoka?",
                "options": [
                  "De avião, na segunda-feira às oito da manhã.",
                  "De trem, na segunda-feira à tarde.",
                  "De avião, na terça-feira às dez.",
                  "De ônibus, na segunda-feira à noite."
                ]
              },
              "answer": "De avião, na segunda-feira às oito da manhã.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "jpt.ex.m34ez1t2ab7nbh",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.jpt.ex.m34ez1t2ab7nbh",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "はやく よやく ___ よかった。 もう きっぷ が ありません。",
                "translation": "Eu devia ter reservado antes. Já não tem mais bilhete.",
                "options": [
                  "すれば",
                  "しなければ",
                  "して",
                  "しよう"
                ]
              },
              "answer": "すれば",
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
            "sourceId": "jpt.ex.zs81zz8t0lbjha",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.jpt.ex.zs81zz8t0lbjha",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Ordene as palavras",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "インターネット",
                  "で",
                  "けんさく",
                  "しました"
                ],
                "translation": "Pesquisei na internet."
              },
              "answer": "インターネット で けんさく しました",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jpt.ex.ewatjot5e7d4qf",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.jpt.ex.ewatjot5e7d4qf",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leia e responda",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jpt.stim.b1-u10-nikki",
                  "document": "post",
                  "setting": "Ayaka conta numa rede social um dia complicado.",
                  "from": "あやか",
                  "lines": [
                    "きょう は ほんとうに こまりました。",
                    "あさ、 でんしゃ の なか で スマホ を なくして しまいました。",
                    "えき で きいても、 ありませんでした。",
                    "もう ない かもしれない と おもって、 なみだ が でそう でした。",
                    "でも、 よる けいさつ から でんわ が ありました。",
                    "スマホ は つぎ の えき に あった そう です。",
                    "ほんとうに ほっと しました。"
                  ]
                },
                "question": "O que aconteceu com a Ayaka de manhã?",
                "options": [
                  "Perdeu o celular no trem.",
                  "Esqueceu o celular em casa.",
                  "Chegou atrasada à estação.",
                  "Brigou com um amigo no trem."
                ]
              },
              "answer": "Perdeu o celular no trem.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "jpt.ex.4uux2qjhuns4f3",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.jpt.ex.4uux2qjhuns4f3",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Complete a frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "ふたつ の みせ を ___、 やすい ほう で かいました。",
                "translation": "Comparei as duas lojas e comprei na mais barata.",
                "options": [
                  "くらべて",
                  "くらべる",
                  "くらべた",
                  "くらべ"
                ]
              },
              "answer": "くらべて",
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
  "es-from-it": {
    "courseCode": "es-from-it",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Saluti e presentazioni",
        "units": 17
      },
      {
        "level": "A2",
        "firstUnitTitle": "Che cosa hai fatto nel fine settimana?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Esperienze di vita",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "esi.ex.3tcb4nc2f9dm57",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.esi.ex.3tcb4nc2f9dm57",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Che cosa significa “¿cuántos años tienes?”?",
              "payload": {
                "type": "translation_choice",
                "word": "¿cuántos años tienes?",
                "options": [
                  "quanti anni hai?",
                  "di dove sei?",
                  "come ti chiami?",
                  "come stai?"
                ]
              },
              "answer": "quanti anni hai?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "esi.ex.za8vwcso3g1yv6",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.esi.ex.za8vwcso3g1yv6",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Mi celular es ___ y blanco.",
                "translation": "Il mio cellulare è piccolo e bianco.",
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
            "sourceId": "esi.ex.nn8pv7pacj4z3k",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.esi.ex.nn8pv7pacj4z3k",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Quisiera ___ croissants, por favor.",
                "translation": "Vorrei due cornetti, per favore.",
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
            "sourceId": "esi.ex.1ii5ooyk4o1xyn",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.esi.ex.1ii5ooyk4o1xyn",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "La camiseta es muy ___.",
                "translation": "La maglietta è molto cara.",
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
            "sourceId": "esi.ex.ymzlxhg9xdwz6z",
            "dimension": "sentences",
            "unit": 15,
            "exercise": {
              "id": "placement.esi.ex.ymzlxhg9xdwz6z",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "¿Cuándo es tu ___?",
                "translation": "Quando è il tuo compleanno?",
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
            "sourceId": "esi.ex.119l4gywfrek7j",
            "dimension": "structures",
            "unit": 16,
            "exercise": {
              "id": "placement.esi.ex.119l4gywfrek7j",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Il mare è più bello della città."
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
            "sourceId": "esi.ex.gv7xrbr5a5dc83",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.esi.ex.gv7xrbr5a5dc83",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "¿Tienes el ___? — Sí, está en mi mochila.",
                "translation": "Hai il passaporto? — Sì, è nel mio zaino.",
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
            "sourceId": "esi.ex.ia19i273pmfprv",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.esi.ex.ia19i273pmfprv",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Ho tanti ricordi della mia infanzia."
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
            "sourceId": "esi.ex.8l0ryqfgbxiqoc",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.esi.ex.8l0ryqfgbxiqoc",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "esi.stim.a2-u5-noticia",
                  "document": "message",
                  "setting": "Ana scrive al suo vicino Mateo di una cosa successa nella loro via.",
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
                "question": "Che tempo faceva ieri sera?",
                "options": [
                  "Pioveva molto",
                  "Faceva molto caldo",
                  "Nevicava",
                  "C’era il sole"
                ]
              },
              "answer": "Pioveva molto",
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
            "sourceId": "esi.ex.v02psvn6747i8x",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.esi.ex.v02psvn6747i8x",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Mi fa male la gamba e ho la febbre."
              },
              "answer": "Me duele la pierna y tengo fiebre.",
              "acceptedAnswers": [
                "Tengo fiebre y me duele la pierna."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "esi.ex.t50nn2aawzlv99",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.esi.ex.t50nn2aawzlv99",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "esi.stim.a2-u10-facultad",
                  "document": "message",
                  "setting": "Un messaggio di Valentina (Valen) a suo papà.",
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
                "question": "Che cosa deve fare suo papà per leggere l’email?",
                "options": [
                  "Scaricare l’app dell’università",
                  "Chiamare l’università",
                  "Cambiare la sua password",
                  "Comprare un computer nuovo"
                ]
              },
              "answer": "Scaricare l’app dell’università",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "esi.ex.4opr8thtej4bpn",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.esi.ex.4opr8thtej4bpn",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Nunca nos ___. Nos llevamos muy bien.",
                "translation": "Non litighiamo mai. Andiamo molto d’accordo.",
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
            "sourceId": "esi.ex.kjklp2uz78klxg",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.esi.ex.kjklp2uz78klxg",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Il mio passatempo preferito è correre nel parco."
              },
              "answer": "Mi pasatiempo favorito es correr en el parque.",
              "acceptedAnswers": [
                "Correr en el parque es mi pasatiempo favorito."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "esi.ex.cqm83z43byuhhj",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.esi.ex.cqm83z43byuhhj",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "esi.stim.b1-u4-cafeteria",
                  "document": "post",
                  "setting": "Tomás scrive dei suoi progetti il giorno del suo compleanno.",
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
                "question": "Che cosa saprà Tomás se il suo progetto non va bene?",
                "options": [
                  "Che almeno ci ha provato",
                  "Che deve tornare a Puebla",
                  "Che gli servono più soldi",
                  "Che Oaxaca è stata una cattiva idea"
                ]
              },
              "answer": "Che almeno ci ha provato",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "esi.ex.7zvfa4wprtkik3",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.esi.ex.7zvfa4wprtkik3",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Es importante que ___ la carta antes de la fecha límite.",
                "translation": "È importante che tu mandi la lettera prima della scadenza.",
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
            "sourceId": "esi.ex.8erduqljn5cowl",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.esi.ex.8erduqljn5cowl",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Te lo mando per messaggio stasera."
              },
              "answer": "Te lo mando por mensaje esta noche.",
              "acceptedAnswers": [
                "Esta noche te lo mando por mensaje.",
                "Te lo mando esta noche por mensaje."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "esi.ex.3qn8dfoixcvhng",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.esi.ex.3qn8dfoixcvhng",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "esi.stim.b1-u10-articulo",
                  "document": "description",
                  "setting": "Un articolo di giornale il giorno dopo la tempesta.",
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
                "question": "Che cosa ha raccontato Rosa al giornale?",
                "options": [
                  "Che l’acqua era arrivata nella sua cucina in dieci minuti",
                  "Che era la tempesta più forte dell’anno",
                  "Che 300 case hanno problemi con l’acqua",
                  "Che le scuole avrebbero riaperto lunedì"
                ]
              },
              "answer": "Che l’acqua era arrivata nella sua cucina in dieci minuti",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "esi.ex.o27xvilsr57fm4",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.esi.ex.o27xvilsr57fm4",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Me ___: ahora estoy de acuerdo contigo.",
                "translation": "Mi hai convinto: ora sono d’accordo con te.",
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
  "fr-from-it": {
    "courseCode": "fr-from-it",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Saluti e presentazioni",
        "units": 17
      },
      {
        "level": "A2",
        "firstUnitTitle": "Che cosa hai fatto nel fine settimana?",
        "units": 13
      },
      {
        "level": "B1",
        "firstUnitTitle": "Esperienze di vita",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "fri.ex.jddk6ibtb7vynq",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.fri.ex.jddk6ibtb7vynq",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Che cosa significa “tu as”?",
              "payload": {
                "type": "translation_choice",
                "word": "tu as",
                "options": [
                  "hai",
                  "ho",
                  "lui ha",
                  "sei"
                ]
              },
              "answer": "hai",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "fri.ex.xnsx0g1wlut704",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.fri.ex.xnsx0g1wlut704",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Qu'est-ce que c'est? — ___ un téléphone.",
                "translation": "Che cos’è? — È un telefono.",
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
            "sourceId": "fri.ex.eisjqngr86urgp",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.fri.ex.eisjqngr86urgp",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Une bouteille de ___, s'il vous plaît.",
                "translation": "Una bottiglia di vino, per favore.",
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
            "sourceId": "fri.ex.0wm06lvtr8852o",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.fri.ex.0wm06lvtr8852o",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Tu as ___ de frères?",
                "translation": "Quanti fratelli hai?",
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
            "sourceId": "fri.ex.pdgfkxtauj12ea",
            "dimension": "sentences",
            "unit": 15,
            "exercise": {
              "id": "placement.fri.ex.pdgfkxtauj12ea",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Le 21 ___, c'est la Fête de la musique.",
                "translation": "Il 21 giugno è la Festa della Musica.",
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
            "sourceId": "fri.ex.5r9ozsnxpevnxx",
            "dimension": "structures",
            "unit": 16,
            "exercise": {
              "id": "placement.fri.ex.5r9ozsnxpevnxx",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "D'estate il mare è bello."
              },
              "answer": "La mer est belle en été.",
              "acceptedAnswers": [
                "En été la mer est belle.",
                "La mer en été est belle."
              ],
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
            "sourceId": "fri.ex.ur323cf6dxcs0z",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.fri.ex.ur323cf6dxcs0z",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Le train est arrivé ___.",
                "translation": "Il treno è arrivato in orario.",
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
            "sourceId": "fri.ex.uexzne2ocbwcs9",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.fri.ex.uexzne2ocbwcs9",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Di solito giocavamo in giardino."
              },
              "answer": "D'habitude on jouait dans le jardin.",
              "acceptedAnswers": [
                "On jouait dans le jardin d'habitude.",
                "On jouait d'habitude dans le jardin."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "fri.ex.21cb13vwvok2cw",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.fri.ex.21cb13vwvok2cw",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "fri.stim.a2-u6-invitation",
                  "document": "message",
                  "setting": "Chloé scrive ai suoi amici giovedì.",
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
                "question": "Quand’è la festa di Chloé?",
                "options": [
                  "Sabato alle otto, tra due giorni.",
                  "Giovedì sera.",
                  "Tra due settimane.",
                  "Domenica pomeriggio."
                ]
              },
              "answer": "Sabato alle otto, tra due giorni.",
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
            "sourceId": "fri.ex.d2ddfgub4sf3y0",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.fri.ex.d2ddfgub4sf3y0",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Ne prendo due per mio fratello."
              },
              "answer": "J'en prends deux pour mon frère.",
              "acceptedAnswers": [
                "Pour mon frère j'en prends deux."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "fri.ex.63wmizyysm00sk",
            "dimension": "context",
            "unit": 11,
            "exercise": {
              "id": "placement.fri.ex.63wmizyysm00sk",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "fri.stim.a2-u11-post",
                  "document": "post",
                  "setting": "Camille racconta i suoi fine settimana su un social.",
                  "from": "Camille",
                  "lines": [
                    "Le samedi, je vais à la plage avec ma copine Julie, qui habite à Nice.",
                    "On y va en bus.",
                    "Le soir, on regarde parfois un film qu'on aime.",
                    "Le dimanche, je me réveille tard et je vais chez mes parents.",
                    "J'y vais à vélo: ils n'habitent pas loin."
                  ]
                },
                "question": "Dove abita Julie?",
                "options": [
                  "A Nizza.",
                  "A Lione.",
                  "Con Camille.",
                  "Vicino ai genitori di Camille."
                ]
              },
              "answer": "A Nizza.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "fri.ex.ropf12s5ygejw5",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.fri.ex.ropf12s5ygejw5",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Hugo ___ qu'il est malade.",
                "translation": "Hugo dice che è malato.",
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
            "sourceId": "fri.ex.1dy26sngop1xpf",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.fri.ex.1dy26sngop1xpf",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Continuo a dipingere la domenica."
              },
              "answer": "Je continue à peindre le dimanche.",
              "acceptedAnswers": [
                "Le dimanche je continue à peindre."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "fri.ex.smkshjn5p4s0ba",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.fri.ex.smkshjn5p4s0ba",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "fri.stim.b1-u6-cinq-choses",
                  "document": "post",
                  "setting": "Una blogger di viaggi dà consigli per visitare la Francia.",
                  "title": "Cinq choses à ne pas faire en France",
                  "lines": [
                    "N'entre pas dans un magasin sans dire bonjour: pour les Français, c'est très impoli.",
                    "Ne fais pas la bise à ton patron le premier jour: dis bonjour, c'est plus poli.",
                    "Au restaurant, ne pars pas après le dessert: prends un café et parle avec tes amis.",
                    "Le dimanche, beaucoup de magasins sont fermés: fais tes courses le samedi.",
                    "Le lundi, beaucoup de musées sont fermés: regarde en ligne avant d'y aller."
                  ]
                },
                "question": "Secondo il post, che cosa non devi fare quando entri in un negozio?",
                "options": [
                  "Entrare senza dire bonjour.",
                  "Parlare in inglese.",
                  "Pagare con la carta.",
                  "Entrare con una valigia."
                ]
              },
              "answer": "Entrare senza dire bonjour.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "fri.ex.k13l6dok3aecv0",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.fri.ex.k13l6dok3aecv0",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Il faut que tu ___ une lettre en anglais.",
                "translation": "Bisogna che tu scriva una lettera in inglese.",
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
            "sourceId": "fri.ex.xsekrwesej55im",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.fri.ex.xsekrwesej55im",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Je",
                  "le",
                  "lui",
                  "envoie",
                  "demain"
                ],
                "translation": "Glielo mando domani."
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
            "sourceId": "fri.ex.tfjsvjgro69xgo",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.fri.ex.tfjsvjgro69xgo",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "fri.stim.b1-u10-titres",
                  "document": "notice",
                  "setting": "I titoli del mattino in un’app di notizie.",
                  "title": "Les informations du jour",
                  "lines": [
                    "Bretagne: une tempête arrive sur la côte cette nuit",
                    "Lyon: incendie dans une usine, personne n'est blessé",
                    "Le gouvernement annonce des trains moins chers",
                    "Foot: Marseille gagne à Paris",
                    "Météo: il fera très chaud demain à Nice"
                  ]
                },
                "question": "Che tempo farà domani a Nizza?",
                "options": [
                  "Farà molto caldo.",
                  "Pioverà.",
                  "Ci sarà una tempesta.",
                  "Farà freddo."
                ]
              },
              "answer": "Farà molto caldo.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "fri.ex.3vd49et51qez4m",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.fri.ex.3vd49et51qez4m",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Tu m'as ___: maintenant, je suis d'accord avec toi.",
                "translation": "Mi hai convinto: adesso sono d’accordo con te.",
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
  "pt-from-it": {
    "courseCode": "pt-from-it",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Saluti e presentazioni",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "Che cosa hai fatto nel fine settimana?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Esperienze di vita",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "pti.ex.6xkd459q8ahtmd",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.pti.ex.6xkd459q8ahtmd",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Che cosa significa “vinte”?",
              "payload": {
                "type": "translation_choice",
                "word": "vinte",
                "options": [
                  "venti",
                  "quindici",
                  "diciotto",
                  "dieci"
                ]
              },
              "answer": "venti",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "pti.ex.7amcgmvl20q9zo",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.pti.ex.7amcgmvl20q9zo",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "A caneta é ___.",
                "translation": "La penna è rossa.",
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
            "sourceId": "pti.ex.6t5npjtiqov2m1",
            "dimension": "sentences",
            "unit": 8,
            "exercise": {
              "id": "placement.pti.ex.6t5npjtiqov2m1",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Almoço e ___ trabalho.",
                "translation": "Pranzo e poi lavoro.",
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
            "sourceId": "pti.ex.y9kxpch3hikw79",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.pti.ex.y9kxpch3hikw79",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Hoje eu não ___, amanhã sim.",
                "translation": "Oggi non posso, domani sì.",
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
            "sourceId": "pti.ex.ziaakexj3c2xj6",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.pti.ex.ziaakexj3c2xj6",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ela trabalha em um ___ no centro.",
                "translation": "Lei lavora in un ufficio in centro.",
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
            "sourceId": "pti.ex.057wwj1j6cqpsy",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.pti.ex.057wwj1j6cqpsy",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "A dicembre fa molto caldo in Brasile."
              },
              "answer": "Em dezembro faz muito calor no Brasil.",
              "acceptedAnswers": [
                "Faz muito calor no Brasil em dezembro.",
                "No Brasil faz muito calor em dezembro.",
                "Em dezembro no Brasil faz muito calor.",
                "No Brasil em dezembro faz muito calor.",
                "Faz muito calor em dezembro no Brasil."
              ],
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
            "sourceId": "pti.ex.onj7ruq38t7fj6",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.pti.ex.onj7ruq38t7fj6",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "A ___ foi longa, mas legal.",
                "translation": "Il viaggio è stato lungo, ma bello.",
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
            "sourceId": "pti.ex.u9vta9z29zgzct",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.pti.ex.u9vta9z29zgzct",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Mio nonno abitava in una fattoria."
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
            "sourceId": "pti.ex.c3sf446t5qpdfg",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.pti.ex.c3sf446t5qpdfg",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "pti.stim.a2-u5-praia",
                  "document": "post",
                  "setting": "Una ragazza racconta una cosa che le è successa in spiaggia.",
                  "from": "Júlia",
                  "title": "Que dia!",
                  "lines": [
                    "Vocês não vão acreditar no que aconteceu ontem!",
                    "Primeiro, a gente estava tomando sol na praia de Copacabana.",
                    "De repente, um cachorro pegou a minha sandália e saiu correndo.",
                    "Enquanto todo mundo ria, eu corria atrás dele. No final, o dono devolveu a sandália."
                  ]
                },
                "question": "Che cosa stavano facendo in spiaggia?",
                "options": [
                  "Stavano prendendo il sole",
                  "Stavano giocando a calcio",
                  "Stavano nuotando",
                  "Stavano mangiando"
                ]
              },
              "answer": "Stavano prendendo il sole",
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
            "sourceId": "pti.ex.yu2wrf06xaqoqz",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.pti.ex.yu2wrf06xaqoqz",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Ho già preso appuntamento per domani."
              },
              "answer": "Já marquei uma consulta para amanhã.",
              "acceptedAnswers": [
                "Já marquei para amanhã uma consulta.",
                "Para amanhã já marquei uma consulta."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "pti.ex.f5xqvfrl2sqru6",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.pti.ex.f5xqvfrl2sqru6",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "pti.stim.a2-u10-app",
                  "document": "notice",
                  "setting": "Le istruzioni per usare l’app di una biblioteca.",
                  "title": "Aplicativo da biblioteca",
                  "lines": [
                    "Baixe o aplicativo da Biblioteca Municipal.",
                    "Crie uma conta com o seu e-mail e escolha uma senha.",
                    "Não compartilhe a sua senha com ninguém.",
                    "Para apagar a sua conta, fale com a biblioteca."
                  ]
                },
                "question": "Che cosa bisogna fare prima?",
                "options": [
                  "Scaricare l’app della biblioteca",
                  "Andare in biblioteca",
                  "Mandare un’e-mail",
                  "Cancellare l’account"
                ]
              },
              "answer": "Scaricare l’app della biblioteca",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "pti.ex.4zw7ehtf1xvy5h",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.pti.ex.4zw7ehtf1xvy5h",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ela ___ sente cansada hoje.",
                "translation": "Oggi lei si sente stanca.",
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
            "sourceId": "pti.ex.txr6afvo9h0dvz",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.pti.ex.txr6afvo9h0dvz",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Il mio passatempo preferito è disegnare."
              },
              "answer": "O meu passatempo favorito é desenhar.",
              "acceptedAnswers": [
                "Desenhar é o meu passatempo favorito."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "pti.ex.51zbtl94hs0mdd",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.pti.ex.51zbtl94hs0mdd",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "pti.stim.b1-u4-daqui",
                  "document": "post",
                  "setting": "Gabi pubblica su un social come immagina la sua vita tra cinque anni.",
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
                "question": "Che cosa farà Gabi quando avrà soldi?",
                "options": [
                  "Visitare la Chapada Diamantina",
                  "Comprare una macchina",
                  "Trasferirsi a Belém",
                  "Smettere di lavorare"
                ]
              },
              "answer": "Visitare la Chapada Diamantina",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "pti.ex.a3hkb1o7j213ii",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.pti.ex.a3hkb1o7j213ii",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "É importante que você ___ a carta antes do prazo.",
                "translation": "È importante che tu mandi la lettera prima della scadenza.",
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
            "sourceId": "pti.ex.m5ky8f5dp8x4zh",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.pti.ex.m5ky8f5dp8x4zh",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Cerco un apparecchio che abbia una buona batteria."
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
            "sourceId": "pti.ex.br48ap4rmwyh5f",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.pti.ex.br48ap4rmwyh5f",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "pti.stim.b1-u10-manchetes",
                  "document": "post",
                  "setting": "I titoli del giorno su un sito di notizie.",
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
                "question": "Perché a Recife ci sono cinquanta famiglie senza casa?",
                "options": [
                  "Per una tempesta",
                  "Per un incendio",
                  "Per una partita di calcio",
                  "Per una festa"
                ]
              },
              "answer": "Per una tempesta",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "pti.ex.qrmz8xd2zvj5a8",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.pti.ex.qrmz8xd2zvj5a8",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Eu ___ ao cinema hoje, mas estou muito cansado.",
                "translation": "Andrei al cinema oggi, ma sono molto stanco.",
                "options": [
                  "iria",
                  "fui",
                  "vai"
                ]
              },
              "answer": "iria",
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
  "zh-from-it": {
    "courseCode": "zh-from-it",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Toni e saluti",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "Che cosa hai fatto nel weekend?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Esperienze di vita",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "zhi.ex.oqs3w146a3w9tp",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.zhi.ex.oqs3w146a3w9tp",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Che cosa significa “多大”?",
              "payload": {
                "type": "translation_choice",
                "word": "多大",
                "options": [
                  "che età?",
                  "quale?",
                  "quanti?",
                  "quest’anno"
                ]
              },
              "answer": "che età?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhi.ex.1ty5adixiq63tq",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.zhi.ex.1ty5adixiq63tq",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "这是___的电脑？",
                "translation": "Di chi è questo computer?",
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
            "sourceId": "zhi.ex.3epfchvxm5wbhl",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.zhi.ex.3epfchvxm5wbhl",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "这个苹果很___。",
                "translation": "Questa mela è molto buona.",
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
            "sourceId": "zhi.ex.zb6vw3gtnx7d4q",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zhi.ex.zb6vw3gtnx7d4q",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "她___漂亮。",
                "translation": "È molto bella.",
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
            "sourceId": "zhi.ex.xeeufdjnike172",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.zhi.ex.xeeufdjnike172",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "她是我的___，我们都是大学生。",
                "translation": "È la mia compagna di classe; siamo tutte e due studentesse universitarie.",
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
            "sourceId": "zhi.ex.m86tacsqzimow7",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.zhi.ex.m86tacsqzimow7",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Il mio compleanno è l’8 maggio."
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
            "sourceId": "zhi.ex.w44gf392gjq2m5",
            "dimension": "sentences",
            "unit": 3,
            "exercise": {
              "id": "placement.zhi.ex.w44gf392gjq2m5",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "我不能吃___的。",
                "translation": "Non posso mangiare cose piccanti.",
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
            "sourceId": "zhi.ex.rpq1mi5849gqck",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.zhi.ex.rpq1mi5849gqck",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "我",
                  "晚上",
                  "给",
                  "你",
                  "打电话"
                ],
                "translation": "Stasera ti chiamo."
              },
              "answer": "我晚上给你打电话。",
              "acceptedAnswers": [
                "晚上我给你打电话。"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhi.ex.l3caw11wxvc8wx",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.zhi.ex.l3caw11wxvc8wx",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhi.stim.a2-u5-qingjia",
                  "document": "message",
                  "setting": "Anna scrive al suo professore.",
                  "from": "安娜",
                  "to": "陈老师",
                  "lines": [
                    "陈老师，您好！",
                    "我生病了，发烧，今天不能来学校。",
                    "对不起！"
                  ]
                },
                "question": "Perché Anna non va a scuola?",
                "options": [
                  "Si è ammalata e ha la febbre",
                  "Le fa male la pancia",
                  "Deve lavorare",
                  "Non si è svegliata in tempo"
                ]
              },
              "answer": "Si è ammalata e ha la febbre",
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
            "sourceId": "zhi.ex.gv2l5kwpr01vu9",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.zhi.ex.gv2l5kwpr01vu9",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Ti ho mandato le foto."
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
            "sourceId": "zhi.ex.acahvxt7nt5mq2",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.zhi.ex.acahvxt7nt5mq2",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhi.stim.a2-u10-jiehun",
                  "document": "post",
                  "setting": "Wang Ming racconta una notizia della sua famiglia.",
                  "from": "王明",
                  "lines": [
                    "我姐姐下个月结婚！",
                    "她的男朋友是我们的邻居。",
                    "他们是小的时候认识的。",
                    "我们都很高兴！"
                  ]
                },
                "question": "Chi si sposa il mese prossimo?",
                "options": [
                  "La sorella maggiore di Wang Ming",
                  "Wang Ming",
                  "La vicina di Wang Ming",
                  "Il fratello di Wang Ming"
                ]
              },
              "answer": "La sorella maggiore di Wang Ming",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhi.ex.0qcuik0b1q7gsp",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zhi.ex.0qcuik0b1q7gsp",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "先写作业，___玩游戏。",
                "translation": "Prima fai i compiti e poi gioca.",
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
            "sourceId": "zhi.ex.f2ezbuhaa3jdra",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.zhi.ex.f2ezbuhaa3jdra",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "La nonna balla in piazza tutte le sere."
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
            "sourceId": "zhi.ex.zycb2wqz5nb4n4",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.zhi.ex.zycb2wqz5nb4n4",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhi.stim.b1-u4-xinnian",
                  "document": "post",
                  "setting": "Mark pubblica i suoi buoni propositi per l’anno nuovo.",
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
                "question": "Perché Mark vuole studiare tanto cinese?",
                "options": [
                  "Per andare a studiare in Cina",
                  "Per lavorare in una caffetteria",
                  "Per trasferirsi a Shenzhen",
                  "Per leggere il giornale"
                ]
              },
              "answer": "Per andare a studiare in Cina",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhi.ex.dj01jg260vbzds",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.zhi.ex.dj01jg260vbzds",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___的张经理：您好！",
                "translation": "Gentile direttrice Zhang, buongiorno!",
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
            "sourceId": "zhi.ex.c9uo29mb8mw1xi",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.zhi.ex.c9uo29mb8mw1xi",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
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
                "translation": "Il cellulare è rimasto senza batteria."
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
            "sourceId": "zhi.ex.u5cp00rfpseuxl",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.zhi.ex.u5cp00rfpseuxl",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "zhi.stim.b1-u10-kaihui",
                  "document": "message",
                  "setting": "Lin Xiaoyu riassume ai compagni quello che ha detto il professore alla riunione.",
                  "from": "林小雨",
                  "lines": [
                    "大家好！今天开会的时候，陈老师说下个星期一要考试。",
                    "他告诉我们，考试以前要多看书。",
                    "老师问大家有没有问题。",
                    "他还让我们星期五以前把作业发给他。",
                    "听说这次考试是一个小时。"
                  ]
                },
                "question": "Che cosa ha chiesto il professor Chen?",
                "options": [
                  "Di mandargli i compiti entro venerdì",
                  "Di venire sabato",
                  "Di leggere il giornale",
                  "Di non fare domande"
                ]
              },
              "answer": "Di mandargli i compiti entro venerdì",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "zhi.ex.e69335wo73itd4",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.zhi.ex.e69335wo73itd4",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "他太忙了，___早饭都没吃。",
                "translation": "Era così impegnato che non ha nemmeno fatto colazione.",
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
  "de-from-it": {
    "courseCode": "de-from-it",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Saluti e presentazioni",
        "units": 17
      },
      {
        "level": "A2",
        "firstUnitTitle": "Che cosa hai fatto nel fine settimana?",
        "units": 13
      },
      {
        "level": "B1",
        "firstUnitTitle": "Esperienze di vita",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "dei.ex.ghsefslr79iyob",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.dei.ex.ghsefslr79iyob",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Che cosa significa “wie alt bist du?”?",
              "payload": {
                "type": "translation_choice",
                "word": "wie alt bist du?",
                "options": [
                  "quanti anni hai?",
                  "da dove vieni?",
                  "dove vivi?",
                  "hai dodici punti?"
                ]
              },
              "answer": "quanti anni hai?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "dei.ex.ivitlngd5reu0m",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.dei.ex.ivitlngd5reu0m",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Das Buch ist ___.",
                "translation": "Il libro è grande.",
                "options": [
                  "groß",
                  "große",
                  "großes",
                  "klein"
                ]
              },
              "answer": "groß",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "dei.ex.usg26ac28e0r0z",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.dei.ex.usg26ac28e0r0z",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ich möchte ___.",
                "translation": "Vorrei pagare.",
                "options": [
                  "zahlen",
                  "essen",
                  "trinken"
                ]
              },
              "answer": "zahlen",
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
            "sourceId": "dei.ex.96jvg0mvbso0h6",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.dei.ex.96jvg0mvbso0h6",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Ich nehme ___ Pullover.",
                "translation": "Prendo il maglione.",
                "options": [
                  "den",
                  "der",
                  "die",
                  "das"
                ]
              },
              "answer": "den",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "dei.ex.r8bzfmfq1ehyg0",
            "dimension": "sentences",
            "unit": 14,
            "exercise": {
              "id": "placement.dei.ex.r8bzfmfq1ehyg0",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Das Buch ist ___ lang.",
                "translation": "Il libro è piuttosto lungo.",
                "options": [
                  "ziemlich",
                  "sehr",
                  "ein bisschen",
                  "nicht"
                ]
              },
              "answer": "ziemlich",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "dei.ex.ahfp58cysib6im",
            "dimension": "structures",
            "unit": 16,
            "exercise": {
              "id": "placement.dei.ex.ahfp58cysib6im",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Im",
                  "Herbst",
                  "ist",
                  "es",
                  "oft",
                  "bewölkt"
                ],
                "translation": "In autunno è spesso nuvoloso."
              },
              "answer": "Im Herbst ist es oft bewölkt.",
              "acceptedAnswers": [
                "Es ist im Herbst oft bewölkt.",
                "Oft ist es im Herbst bewölkt."
              ],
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
            "sourceId": "dei.ex.dnv11ndsh4zqhx",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.dei.ex.dnv11ndsh4zqhx",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Letztes Jahr bin ich ins ___ gefahren.",
                "translation": "L’anno scorso sono andato all’estero.",
                "options": [
                  "Ausland",
                  "Reise",
                  "Koffer",
                  "Urlaub"
                ]
              },
              "answer": "Ausland",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "dei.ex.ie716a3th4bxvb",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.dei.ex.ie716a3th4bxvb",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Damals",
                  "waren",
                  "wir",
                  "sehr",
                  "glücklich"
                ],
                "translation": "Allora eravamo molto felici."
              },
              "answer": "Damals waren wir sehr glücklich.",
              "acceptedAnswers": [
                "Wir waren damals sehr glücklich."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "dei.ex.2y7x0j5fezu08w",
            "dimension": "context",
            "unit": 6,
            "exercise": {
              "id": "placement.dei.ex.2y7x0j5fezu08w",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "dei.stim.a2-u6-einladung",
                  "document": "email",
                  "setting": "Sophie invita i suoi amici al suo compleanno.",
                  "title": "Einladung",
                  "from": "Sophie",
                  "lines": [
                    "Hallo zusammen!",
                    "Am Samstag werde ich zwanzig! Ich lade euch zu meiner Feier ein.",
                    "Wir feiern um sieben Uhr im Garten.",
                    "Bitte bringt Saft oder Wasser mit. Keine Geschenke, bitte!",
                    "Ich hole euch um halb sieben am Bahnhof ab.",
                    "Bis Samstag! Sophie"
                  ]
                },
                "question": "Che cosa devono portare gli invitati?",
                "options": [
                  "Succo o acqua.",
                  "Un regalo.",
                  "Una torta.",
                  "Niente."
                ]
              },
              "answer": "Succo o acqua.",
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
            "sourceId": "dei.ex.rfqk4sdqygre2f",
            "dimension": "structures",
            "unit": 9,
            "exercise": {
              "id": "placement.dei.ex.rfqk4sdqygre2f",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Ich",
                  "arbeite",
                  "mehr",
                  "als",
                  "du"
                ],
                "translation": "Lavoro più di te."
              },
              "answer": "Ich arbeite mehr als du.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "dei.ex.t77dzj3yjg87an",
            "dimension": "context",
            "unit": 11,
            "exercise": {
              "id": "placement.dei.ex.t77dzj3yjg87an",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "dei.stim.a2-u11-nachbarn",
                  "document": "post",
                  "setting": "Sara scrive su un social network dei suoi vicini e del suo ragazzo.",
                  "from": "Sara",
                  "lines": [
                    "Ich wohne seit drei Jahren in Berlin.",
                    "Meine Nachbarn heißen Paul und Emma. Sie sind seit zehn Jahren verheiratet.",
                    "Sie streiten sich nie und sie kochen oft zusammen. Das ist schön!",
                    "Mein Freund Tom und ich streiten uns oft. Aber zusammen sind wir sehr glücklich!"
                  ]
                },
                "question": "Com’è il rapporto tra Paul ed Emma?",
                "options": [
                  "Ottimo: non litigano mai e cucinano insieme.",
                  "Litigano spesso.",
                  "Si sposano quest’anno.",
                  "Non si conoscono bene."
                ]
              },
              "answer": "Ottimo: non litigano mai e cucinano insieme.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "dei.ex.rilvpdn8rkf57a",
            "dimension": "grammar",
            "unit": 12,
            "exercise": {
              "id": "placement.dei.ex.rilvpdn8rkf57a",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "An deiner Stelle ___ ich mit dem Chef sprechen.",
                "translation": "Al tuo posto parlerei con il capo.",
                "options": [
                  "würde",
                  "werde",
                  "will",
                  "muss"
                ]
              },
              "answer": "würde",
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
            "sourceId": "dei.ex.lv0wg02axpujf7",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.dei.ex.lv0wg02axpujf7",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Wir",
                  "wandern",
                  "am",
                  "Samstag",
                  "gemeinsam",
                  "zum",
                  "See"
                ],
                "translation": "Sabato andiamo insieme a piedi fino al lago."
              },
              "answer": "Wir wandern am Samstag gemeinsam zum See.",
              "acceptedAnswers": [
                "Am Samstag wandern wir gemeinsam zum See.",
                "Wir wandern gemeinsam am Samstag zum See.",
                "Gemeinsam wandern wir am Samstag zum See."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "dei.ex.xk0rxne9dihd1x",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.dei.ex.xk0rxne9dihd1x",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "dei.stim.b1-u4-zuerich",
                  "document": "email",
                  "setting": "Laura scrive alla sua amica Hanna da Friburgo per raccontarle un grande progetto.",
                  "from": "Laura",
                  "to": "Hanna",
                  "lines": [
                    "Liebe Hanna,",
                    "ich habe vor, im Herbst nach Zürich auszuwandern!",
                    "Dort möchte ich selbstständig als Köchin arbeiten.",
                    "In der Schweiz verdient man mehr, aber das Leben ist auch teurer.",
                    "Wenn ich mehr Geld hätte, würde ich ein kleines Restaurant kaufen.",
                    "Seit einem Jahr spare ich jeden Monat.",
                    "Wenn du Lust hast, besuchst du mich im Winter, ja? Bis bald!"
                  ]
                },
                "question": "Che cosa ha in programma Laura in autunno?",
                "options": [
                  "Emigrare a Zurigo.",
                  "Andare a trovare Hanna.",
                  "Aprire un ristorante a Friburgo.",
                  "Fare il giro del mondo."
                ]
              },
              "answer": "Emigrare a Zurigo.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "dei.ex.y18pkl0coa12hh",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.dei.ex.y18pkl0coa12hh",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "Weißt du, ___ der Kunde heute kommt?",
                "translation": "Sai se il cliente viene oggi?",
                "options": [
                  "ob",
                  "dass",
                  "wenn",
                  "weil"
                ]
              },
              "answer": "ob",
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
            "sourceId": "dei.ex.gmv1qfpq2bpyad",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.dei.ex.gmv1qfpq2bpyad",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "Ich",
                  "bin",
                  "nicht",
                  "von",
                  "meinem",
                  "Handy",
                  "abhängig"
                ],
                "translation": "Non dipendo dal mio cellulare."
              },
              "answer": "Ich bin nicht von meinem Handy abhängig.",
              "acceptedAnswers": [
                "Von meinem Handy bin ich nicht abhängig."
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "dei.ex.wr4dp3k6js0e1q",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.dei.ex.wr4dp3k6js0e1q",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "dei.stim.b1-u10-schlagzeilen",
                  "document": "notice",
                  "setting": "I titoli del mattino in un’app di notizie.",
                  "title": "Nachrichten am Morgen",
                  "lines": [
                    "Köln: Großes Fest im Park fand trotz Regen statt",
                    "München: Zug nach Wien kam drei Stunden zu spät",
                    "Hamburg: Polizei fand verlorenen Hund im Museum",
                    "Basel: Viele Leute kamen zur neuen Bäckerei am Rhein",
                    "Nachrichten am Handy: Junge Leute lesen oft nur die Schlagzeilen"
                  ]
                },
                "question": "Che cosa è successo a Colonia?",
                "options": [
                  "C’è stata una grande festa nel parco, anche se pioveva.",
                  "La festa non si è fatta per la pioggia.",
                  "Un treno è arrivato con tre ore di ritardo.",
                  "La polizia ha trovato un cane nel parco."
                ]
              },
              "answer": "C’è stata una grande festa nel parco, anche se pioveva.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "dei.ex.k0tvhqhtcn62xr",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.dei.ex.k0tvhqhtcn62xr",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ wir das Fest im Juni machen?",
                "translation": "Potremmo fare la festa a giugno?",
                "options": [
                  "Könnten",
                  "Könnt",
                  "Könnte",
                  "Müssen"
                ]
              },
              "answer": "Könnten",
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
  "ja-from-it": {
    "courseCode": "ja-from-it",
    "version": "placement-v1",
    "levels": [
      {
        "level": "A1",
        "firstUnitTitle": "Saluti e presentazioni",
        "units": 16
      },
      {
        "level": "A2",
        "firstUnitTitle": "Che cosa stai facendo?",
        "units": 12
      },
      {
        "level": "B1",
        "firstUnitTitle": "Ricordi d’infanzia",
        "units": 12
      }
    ],
    "bands": [
      {
        "level": "A1",
        "half": 1,
        "items": [
          {
            "sourceId": "jai.ex.yudzzp12om0az3",
            "dimension": "vocabulary",
            "unit": 3,
            "exercise": {
              "id": "placement.jai.ex.yudzzp12om0az3",
              "lessonId": null,
              "position": 1,
              "type": "translation_choice",
              "skill": "vocabulary",
              "prompt": "Che cosa significa “なんさい”?",
              "payload": {
                "type": "translation_choice",
                "word": "なんさい",
                "options": [
                  "quanti anni?",
                  "di dove?",
                  "mille",
                  "cento"
                ]
              },
              "answer": "quanti anni?",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 12,
              "wordIds": []
            }
          },
          {
            "sourceId": "jai.ex.jtd8d36lcsxx57",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.jai.ex.jtd8d36lcsxx57",
              "lessonId": null,
              "position": 2,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "あに ___ います。",
                "translation": "Ho un fratello maggiore.",
                "options": [
                  "が",
                  "と",
                  "の",
                  "か"
                ]
              },
              "answer": "が",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jai.ex.jhiqoey0i2om27",
            "dimension": "sentences",
            "unit": 7,
            "exercise": {
              "id": "placement.jai.ex.jhiqoey0i2om27",
              "lessonId": null,
              "position": 3,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "___ 12時 に さかな を 食べます。",
                "translation": "A mezzogiorno, alle dodici, mangio pesce.",
                "options": [
                  "ひる",
                  "よる",
                  "あさ",
                  "いま"
                ]
              },
              "answer": "ひる",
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
            "sourceId": "jai.ex.mevpr5vhz9xlha",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.jai.ex.mevpr5vhz9xlha",
              "lessonId": null,
              "position": 4,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "この ラーメン は ___ おいしくない です。",
                "translation": "Questo ramen non è molto buono.",
                "options": [
                  "あまり",
                  "とても",
                  "でも",
                  "も"
                ]
              },
              "answer": "あまり",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jai.ex.hmn4god3v9550y",
            "dimension": "sentences",
            "unit": 13,
            "exercise": {
              "id": "placement.jai.ex.hmn4god3v9550y",
              "lessonId": null,
              "position": 5,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "すみません、 どようび は ちょっと ___ です。",
                "translation": "Mi dispiace, sabato sono un po’ impegnato.",
                "options": [
                  "いそがしい",
                  "ひま",
                  "いっしょに",
                  "しゅうまつ"
                ]
              },
              "answer": "いそがしい",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jai.ex.bq2n8gpfn68sf1",
            "dimension": "structures",
            "unit": 15,
            "exercise": {
              "id": "placement.jai.ex.bq2n8gpfn68sf1",
              "lessonId": null,
              "position": 6,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "えき",
                  "まで",
                  "どうやって",
                  "行きます",
                  "か"
                ],
                "translation": "Come arrivo alla stazione?"
              },
              "answer": "えき まで どうやって 行きます か",
              "acceptedAnswers": [
                "どうやって えき まで 行きます か"
              ],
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
            "sourceId": "jai.ex.kog08y98od4h7d",
            "dimension": "sentences",
            "unit": 2,
            "exercise": {
              "id": "placement.jai.ex.kog08y98od4h7d",
              "lessonId": null,
              "position": 7,
              "type": "fill_blank",
              "skill": "vocabulary",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "ここ で たばこ は ___ です。",
                "translation": "Qui le sigarette non sono permesse.",
                "options": [
                  "だめ",
                  "すき",
                  "しずか",
                  "ゆうめい"
                ]
              },
              "answer": "だめ",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 15,
              "wordIds": []
            }
          },
          {
            "sourceId": "jai.ex.sfec2c4v52f881",
            "dimension": "structures",
            "unit": 4,
            "exercise": {
              "id": "placement.jai.ex.sfec2c4v52f881",
              "lessonId": null,
              "position": 8,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "おてら",
                  "に",
                  "2かい",
                  "行きました"
                ],
                "translation": "Sono andato al tempio due volte."
              },
              "answer": "おてら に 2かい 行きました",
              "acceptedAnswers": [
                "2かい おてら に 行きました"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jai.ex.a534n128svolvw",
            "dimension": "context",
            "unit": 5,
            "exercise": {
              "id": "placement.jai.ex.a534n128svolvw",
              "lessonId": null,
              "position": 9,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jai.stim.a2-u5-heya",
                  "document": "message",
                  "setting": "ルイス cerca casa e scrive ad アナ delle stanze che ha visto.",
                  "from": "ルイス",
                  "to": "アナ",
                  "lines": [
                    "アナ さん、きょう へや を 見ました。",
                    "えき の ちかく の へや は せまい です。",
                    "こうえん の となり の へや は ひろくて しずか です。でも えき から とおい です。",
                    "まち の なか の へや が いちばん たかい です。",
                    "わたし は こうえん の となり の へや が いちばん すき です。"
                  ]
                },
                "question": "Com’è la stanza vicino alla stazione?",
                "options": [
                  "È stretta.",
                  "È spaziosa e tranquilla.",
                  "È la più cara.",
                  "È lontana dalla stazione."
                ]
              },
              "answer": "È stretta.",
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
            "sourceId": "jai.ex.hnexsv8juldwwq",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.jai.ex.hnexsv8juldwwq",
              "lessonId": null,
              "position": 10,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "デザート",
                  "を",
                  "ふたつ",
                  "おねがいします"
                ],
                "translation": "Due dessert, per favore."
              },
              "answer": "デザート を ふたつ おねがいします",
              "acceptedAnswers": [
                "ふたつ デザート を おねがいします"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jai.ex.j4kpp077bqwdwl",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.jai.ex.j4kpp077bqwdwl",
              "lessonId": null,
              "position": 11,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jai.stim.a2-u10-kuruma",
                  "document": "post",
                  "setting": "Yui racconta su un social che cosa pensa della macchina e della bicicletta.",
                  "from": "ゆい",
                  "lines": [
                    "わたし の まち は えき から とおい です。",
                    "バス も あまり 来ない ので、 くるま が ひつよう です。",
                    "でも、 ともだち の けんた さん は くるま に はんたい です。",
                    "けんた さん は じてんしゃ の ほう が いい と おもって います。",
                    "でも、 ふゆ は さむい ので、 わたし は じてんしゃ に はんたい です。",
                    "どう おもいます か？"
                  ]
                },
                "question": "Perché Yui ha bisogno di una macchina?",
                "options": [
                  "Perché la stazione è lontana e gli autobus passano raramente.",
                  "Perché i treni sono cari.",
                  "Perché lavora in un’altra città.",
                  "Perché non le piace camminare."
                ]
              },
              "answer": "Perché la stazione è lontana e gli autobus passano raramente.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "jai.ex.v2cxvxshga5wwr",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.jai.ex.v2cxvxshga5wwr",
              "lessonId": null,
              "position": 12,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "いっしょに 行きません か？ — すみません、 あした は ___…",
                "translation": "Andiamo insieme? — Mi dispiace, domani è un po’…",
                "options": [
                  "ちょっと",
                  "とても",
                  "よく",
                  "いつも"
                ]
              },
              "answer": "ちょっと",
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
            "sourceId": "jai.ex.1tvifjk1c425ry",
            "dimension": "structures",
            "unit": 2,
            "exercise": {
              "id": "placement.jai.ex.1tvifjk1c425ry",
              "lessonId": null,
              "position": 13,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "すこしずつ",
                  "日本語",
                  "が",
                  "はなせる",
                  "よう",
                  "に",
                  "なりました"
                ],
                "translation": "Un po’ alla volta sono riuscito a parlare giapponese."
              },
              "answer": "すこしずつ 日本語 が はなせる よう に なりました",
              "acceptedAnswers": [
                "日本語 が すこしずつ はなせる よう に なりました"
              ],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jai.ex.p82la3o86v0ucg",
            "dimension": "context",
            "unit": 4,
            "exercise": {
              "id": "placement.jai.ex.p82la3o86v0ucg",
              "lessonId": null,
              "position": 14,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jai.stim.b1-u4-shutchou",
                  "document": "schedule",
                  "setting": "Luis annota sulla sua agenda un viaggio di lavoro a Fukuoka.",
                  "title": "しゅっちょう の よてい",
                  "lines": [
                    "げつようび、 あさ 8時 の ひこうき で 福岡 へ 行きます。",
                    "2時 から おきゃくさん の かいしゃ で 会議 が あります。",
                    "よる は おきゃくさん と いっしょに ごはん を 食べます。",
                    "かようび、 10時 に 東京 に かえります。",
                    "かえった あと で、 じょうし に しゅっちょう の ほうこく を しなければ なりません。",
                    "しゅっちょう の しりょう は すいようび まで に だします。"
                  ]
                },
                "question": "Come va Luis a Fukuoka?",
                "options": [
                  "In aereo, lunedì alle otto di mattina.",
                  "In treno, lunedì pomeriggio.",
                  "In aereo, martedì alle dieci.",
                  "In autobus, lunedì sera."
                ]
              },
              "answer": "In aereo, lunedì alle otto di mattina.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "jai.ex.gjtaobiz5f9x7e",
            "dimension": "grammar",
            "unit": 5,
            "exercise": {
              "id": "placement.jai.ex.gjtaobiz5f9x7e",
              "lessonId": null,
              "position": 15,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "はやく よやく ___ よかった。 もう きっぷ が ありません。",
                "translation": "Avrei dovuto prenotare prima. Non ci sono più biglietti.",
                "options": [
                  "すれば",
                  "しなければ",
                  "して",
                  "しよう"
                ]
              },
              "answer": "すれば",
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
            "sourceId": "jai.ex.53yokfj0huc00v",
            "dimension": "structures",
            "unit": 8,
            "exercise": {
              "id": "placement.jai.ex.53yokfj0huc00v",
              "lessonId": null,
              "position": 16,
              "type": "order_words",
              "skill": "sentence_building",
              "prompt": "Metti le parole in ordine",
              "payload": {
                "type": "order_words",
                "tokens": [
                  "インターネット",
                  "で",
                  "けんさく",
                  "しました"
                ],
                "translation": "L’ho cercato su internet."
              },
              "answer": "インターネット で けんさく しました",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 25,
              "wordIds": []
            }
          },
          {
            "sourceId": "jai.ex.ey5xa4ypjii42l",
            "dimension": "context",
            "unit": 10,
            "exercise": {
              "id": "placement.jai.ex.ey5xa4ypjii42l",
              "lessonId": null,
              "position": 17,
              "type": "context_choice",
              "skill": "reading",
              "prompt": "Leggi e rispondi",
              "payload": {
                "type": "context_choice",
                "stimulus": {
                  "kind": "reading",
                  "id": "jai.stim.b1-u10-nikki",
                  "document": "post",
                  "setting": "Ayaka racconta su un social una giornata difficile.",
                  "from": "あやか",
                  "lines": [
                    "きょう は ほんとうに こまりました。",
                    "あさ、 でんしゃ の なか で スマホ を なくして しまいました。",
                    "えき で きいても、 ありませんでした。",
                    "もう ない かもしれない と おもって、 なみだ が でそう でした。",
                    "でも、 よる けいさつ から でんわ が ありました。",
                    "スマホ は つぎ の えき に あった そう です。",
                    "ほんとうに ほっと しました。"
                  ]
                },
                "question": "Che cosa è successo ad Ayaka la mattina?",
                "options": [
                  "Ha perso il cellulare sul treno.",
                  "Ha dimenticato il cellulare a casa.",
                  "È arrivata tardi alla stazione.",
                  "Ha litigato con un amico sul treno."
                ]
              },
              "answer": "Ha perso il cellulare sul treno.",
              "acceptedAnswers": [],
              "explanation": null,
              "difficulty": 1,
              "recommendedSeconds": 50,
              "wordIds": []
            }
          },
          {
            "sourceId": "jai.ex.yjb1b46xno0xqz",
            "dimension": "grammar",
            "unit": 11,
            "exercise": {
              "id": "placement.jai.ex.yjb1b46xno0xqz",
              "lessonId": null,
              "position": 18,
              "type": "fill_blank",
              "skill": "grammar",
              "prompt": "Completa la frase",
              "payload": {
                "type": "fill_blank",
                "sentence": "ふたつ の みせ を ___、 やすい ほう で かいました。",
                "translation": "Ho confrontato i due negozi e ho comprato in quello più economico.",
                "options": [
                  "くらべて",
                  "くらべる",
                  "くらべた",
                  "くらべ"
                ]
              },
              "answer": "くらべて",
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
