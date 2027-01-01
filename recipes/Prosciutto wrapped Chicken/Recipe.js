const recipeData = {"title":"Prosciutto wrapped Chicken","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





new header(`Prosciutto wrapped Chicken`,`Main`,``);

i = new info('Prep Time', '5 min');

 i = new info('Cook Time', '35 min');

 i = new serving('Yield', 4, 'Portions');

i = new ingredient('');
i.add(100, 'g baby spinach');
i.add(200, 'g ricotta cheese');
i.add(50, 'g sun-dried tomatoes<note-ref>drained, chopped');
i.add('Salt & pepper');
i.add(4, ' chicken breast fillets<note-ref>trimmed, ~180g each');
i.add(8, ' slices prosciutto<note-ref>~100g each');
i.add('olive oil spray');
i.add('Steamed baby potatoes & mixed salad leaves<note-ref>to serve');

m = new method('');
m.add('Preheat the oven to 180&deg;C. Line a baking tray with baking paper. Place the spinach in a heatproof bowl and pour over boiling water. Let stand for 30 seconds, then drain. Rinse the spinach under cold water, then squeeze out any excess moisture with your hands and roughly chop.');
m.add('Combine the spinach with ricotta and tomatoes. Season with salt & pepper.');
m.add('Butterfly the chicken breast, open them out flat, and spoon the ricotta mixture over one side of each breast. Fold over to enclose.');
m.add('Wrap each breast in 2 slices of prosciutto and secure them with toothpicks. Place them on the prepared tray, spray with oil and season with pepper.');
m.add('Bake for 30-35 minutes or untill the prosciutto is crisp and the chicken is cooked through. Serve with potatoes and salad and enjoy.');


