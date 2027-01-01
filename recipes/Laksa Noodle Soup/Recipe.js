const recipeData = {"title":"Laksa Noodle Soup","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Laksa Noodle Soup`,`Main`);
	h.add('This is a recipe for a real Malaysian restaurant quality laksa made by sprucing up store bought laksa paste! You canít just dump store bought laksa paste into coconut broth! The key is to freshen up the paste by sautÈing it with garlic, ginger, chilli and lemongrass. Makes a world of difference! This makes 2 large bowls. Because large is the only way to go with Laksa!');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','45 min');

i = new serving('Yield', 2, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Chicken Stock:');
	i.add(500, 'ml chicken broth');
	i.add(250, 'ml water');
	i.add(3, ' chicken drumsticks','note 1');
	
ilabel('Laksa Broth:');
	i.add(1.5, ' tbsp oil');
	i.add(2, ' cloves garlic','minced');
	i.add(2, 'cm piece of ginger','finely grated');
	i.add(1, ' lemongrass','white part grated, note 2');
	i.add(2, ' birds eye chillis','finely chopped, note 3');
	i.add(0.5, ' cup laksa paste','note 4');
	i.add(1, ' x 400g can coconut milk','note 5');
	i.add(2, ' tsp fish sauce','sub soy sauce');
	
i = new ingredient('Noodles & Toppings:');
	i.add(50, 'g vermicelli noodles','dried');
	i.add(100, 'g hokkien noodles','optional, note 6');
	i.add(80, 'g bean sprouts');
	i.add(80, 'g tofu puffs','halved, note 7');
	
i = new ingredient('Laksa Chilli Sauce: ','(Note 8)');
	i.add(0.5, ' tsp sugar');
	i.add(1.5, ' tsp light soy sauce','or all purpose');
	i.add(0.5, ' clove garlic','minced');
	i.add(1.5, ' tsp Laksa paste');
	i.add(1, ' tbsp Sriracha sauce','or other chilli sauce');
	i.add(1, ' tbsp chilli paste','or more Sriracha');
	i.add(1, ' tbsp vegetable oil','or any plain oil');
	
i = new ingredient('Garnish: ','(optional)');
	i.add('Fresh coriander / cilantro','recommended');
	i.add('Lime wedges','recommended');
	i.add('Crispy fried shallots','note 9');
	i.add('Finely sliced red chilli');

m = new method('Prepare the Chicken Stock:');
	m.add('Place Chicken Stock ingredients in a medium saucepan over high heat. Bring to simmer, then reduce to medium high. ');
	m.add('Cook for 25 minutes or until chicken flesh is falling off the bone and liquid reduces by about 1/3. ');
	m.add('Discard skin, pull flesh off the bone and place in bowl, discard bone. Set broth aside.');

m = new method('Mix the Laksa Sauce:');
	m.add('Mix ingredients together in a small bowl. Set aside for 20 minutes.');

m = new method('Make the Laksa Broth:');
	m.add('Heat oil in a large saucepan or small pot over medium low heat. Add garlic and ginger, sautÈ for 20 seconds, then add lemongrass and chillis. Cook for 1 minute.');
	m.add('Add laksa paste. Turn heat up to medium and cook for 2 minutes, stirring constantly, or until fragrant.');
	m.add('Add chicken stock, coconut milk, fish sauce and 2 tsp of Laksa Chilli Sauce. Place lid on and simmer on for 10 minutes.');
	m.add('Adjust to taste using lime juice (for sour) and fish sauce (for saltiness). Add tofu puffs. Leave on turned off stove with lid on for 5 minutes.');

m = new method('Assemble the Laksa:');
	m.add('Prepare noodles per packet directions.');
	m.add('Divide noodles between 2 bowls. Top with shredded chicken.');
	m.add('Pour broth over chicken and top with beansprouts. Sprinkle with Garnishes you choose to use. Serve with Laksa Chilli Sauce on the side.');

n = new notes();
	n.add('I love making this with drumsticks or bone in skin on thighs because the flesh that falls off the bone looks and tastes like the chicken in Laksa that is served at proper Malaysian joints. Also the chicken skin adds richness to the broth. It can be made with chicken breast and boneless thigh, poached per recipe and sliced, but the broth flavour isnít quite as good.');
	n.add('Peel the outer layer off the lemongrass and use just the juicy white bit on the bottom, usually around 3 - 4cm. Donít use the green reedy parts. Can sub with 1 tbsp lemongrass paste.');
	n.add('Birds eye chillies are small red chillis that are commonly found in Australia. Around 3cm long, they are spicy! Deseed them to reduce heat. I leave the seeds in. Feel free to substitute with any spicy chilli you have.');
	n.add('My preferred Laksa Paste is called Por Kwan, which is available at most Asian stores. Best supermarket brand is Ayam Laksa paste, available at Woolworths and Coles in Australia, but it is a bit sweeter than Por Kwan - balance it out with a bit more fish sauce or a squeeze of lime juice. Avoid Valcom - far too sweet and westernised.');
	n.write('The amount of laksa paste required will depend on the brand you use - some have more intense flavours than others. Start with &frac12; cup for sautÈing, then after you add the coconut milk, have a taste test and if you want a stronger flavour, add more laksa paste to taste. Also add fish sauce for saltiness.');
	n.add('My preferred coconut milk is full fat. If Iím desperate and trying to be healthy, I will use low fat. If you use light coconut milk, it reduces to 516 calories per serving with 34.3g fat. I find coconut cream too rich for me.');
	n.add('The ‚Äúbest‚Äù serious Laksa joints in Sydney serve laksa with both vermicelli and hokkien noodles. However, most laksa places only use vermicelli. So Hokkien is optional - add more vermicelli.');
	n.add('Tofu puffs are essential for a true laksa experience! They are deep fried tofu that are ‚Äúsponge-like‚Äù. They soak up the broth so when you bite into them, the broth squirts out in your mouth. They are sold at Asian stores and at Harris Farm Markets in Sydney, in the fridge section with the noodles.');
	n.write('They donít need cooking, they just need to be plonked in the soup to heat up as they soak up the broth.');
	n.write('If you really canít find them, the laksa will still be gorgeous. Tofu puffs are more about the laksa experience rather than flavour.');
	n.add(' Part of the laksa experience in Sydney includes the chilli sauce that is served on the side of the Laksa which I always dollop generously onto my Laksa.');
	n.write('It is not just plain chilli, it has much more flavour. Iíve never found a recipe for it so have created my own. Some of it is used to add more punch to the laksa broth, and the rest is used to serve on the side.');
	n.add('Crispy fried shallots can be purchased at Coles / Woolworths in Australia and Asian grocery stores. They are crispy salt fried shallots pieces that are used to garnish laksa.');

n = new nutrition();
	n.serve = 582;
	n.energy.cals = 780;
	n.carbs.g = 36.8;
	n.protein.g = 18.9;
	n.fat.g = 62.9;
	n.sfat.g = 37.9;
	n.chol.mg = 35;
	n.Na.mg = 2374;
	n.K.mg = 775;
	n.fibre.g = 4.5;
	n.sugar.g = 6.1;
	n.vitA.IU = 50;
	n.vitC.mg = 26.4;
	n.Ca.mg = 60;
	n.Fe.mg = 6.3;
n.show();


