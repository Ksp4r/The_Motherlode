const recipeData = {"title":"Chicken & Leek Sausage Rolls","version":"3.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Chicken & Leek Sausage Rolls`,`Side`,``);

i = new info('Prep Time', '20 min');

i = new info('Cook Time', '35 min');

i = new serving('Yield', 20, 'Rolls');

i = new info('Derivative', 'Australian Good Food');
	i.add('July 2010');

i = new ingredient('');
	i.add(1, ' tbsp olive oil');
	i.add(3, ' leeks<note-ref>, well washed, sliced</note-ref>');
	i.add(1000, 'g lean chicken mince<note-ref>, note 1</note-ref>');
	i.add(2, ' carrots<note-ref>, grated</note-ref>');
	i.add(2, ' tbsp chopped chives');
	i.add(2, ' sheets puff pastry<note-ref>, defrosted</note-ref>');
	i.add(1, ' egg<note-ref>, lightly beaten</note-ref>');
	i.add(1, ' tsp poppy seeds');
	i.add('Salt');
	i.add('Tomato sauce<note-ref>, to serve, note 2</note-ref>');


m = new method('');
	m.add('Preheat the oven to 200&deg;C. Line 2 baking trays with baking paper.');
	m.add('Heat oil in a large pan on medium. Cook the leek, stirring, for 4-5 minutes, until soft but not browned. Transfer to a bowl and allow to cool.');
	m.add('Add the mince, carrot and chives to leek and mix well using hands. Cut pastry sheets in half.');
	m.add('Divide the mince mixture into 4 equal portions. With wet hands, roll 1 portion into a long sausage shape, place on one piece of pastry, 3cm from one long edge. Brush pastry edges with water, then fold over the mixture and press the edges to seal.Place the roll seam side down, cut into 5 pieces and place on the tray.<note-ref> Repeat process for each of the 4 portions.</note-ref>');
	m.add('Brush each sausage roll with a light egg wash and sprinkle with poppy seeds. Bake for 30-35 minutes, until puffed and golden. Serve with tomato sauce.');

n = new notes();
	n.label('Substitutions:');
	n.add('Vary the flavour by using pork or veal mince instead of chicken.');
	n.add('Serve with sweet chilli sauce instead of tomato for a different flavour.');

n = new nutrition();
	n.energy.kJ = 408;
	n.protein.g = 6;
	n.fat.g = 5;
	n.sfat.g = 2;
	n.carbs.g = 8;
	n.sugar.g = 1;
	n.fibre.g = 1;
	n.Na.mg = 83;
n.show();



