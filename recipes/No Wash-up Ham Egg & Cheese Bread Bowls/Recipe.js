const recipeData = {"title":"No Wash-up Ham Egg & Cheese Bread Bowls","version":"2.3.1","type":"Breakfast","meal":["Breakfast"],"style":[],"diet":["Nut Free"],"hero":["Egg","Ham","Cheese","Bread"],"keyword":["Simple","Fast","All in One"]}

//Version 2.3.1






h = new header(`No Wash-up Ham Egg & Cheese Bread Bowls`,`Breakfast`);
	h.add('A great "no washing up" breakfast idea that’s perfect for feeding a crowd because you can make ahead and cook a lot at the same time. Recipe video below!');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield', 4, 'Bowls');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(4, ' bread rolls');
	i.add(2, ' slices ham','halved');
	i.add(4, ' eggs','room temperature');
	i.add(0.5, ' cup mozzarella','shredded');
	i.add(1, ' tbsp fresh parsley','optional, finely chopped');

m = new method();
	m.add('Preheat the oven to 180&deg;C. Cut the tops off the bread rolls and scoop out the centers. <note-ref>For a neat result, use a small knife to cut a round outline before scooping.</note-ref>');
	m.add('Line the bread bowls with a layer of ham. <note-ref>Try to use 1 whole piece to help keep the egg from seeping through.</note-ref> Crack in an egg and top with 2 tbsp of mozzarella and a sprinkle of parsley.');
	m.add('Put the tops back on the rolls. wrap with foil and place in the oven to bake for 15 - 25 minutes until the yolks are just cooked. Remove from the oven and serve immediately.');

n = new notes();
	n.add('You need lunch-sized rolls for this, as small dinner rolls are too small.');
	n.add('You can add whatever fillings you want. Just be sure to line the bread with ham otherwise the egg will soak into the bread.');
	n.add('I have tried this with bacon before but because it is less pliable than ham, I found that it didn’t work as well because I couldn’t mould it into the bread bowl very well which left less room for the egg. It might work better with bacon using a larger bread roll.');
	n.add('Save the bread you scoop out! Use them to make breadcrumbs or croutons.');
	n.add('It doesn’t work as well using shaved slices of ham because the ham doesn’t form a seal in the bread bowl.');
	n.add(' I’ve had a few readers say that it took longer to cook for the egg to set. The cooking time will be impacted by the following:');
		n.sub('How many you are making - the more you are making, the longer it will take.');
		n.sub('How thick the bread bowl walls are. The thicker the wall, the longer it will take for the heat to get to the centre of the bread to cook the egg. I made mine quite thin - about 1cm.');
		n.sub('The type of bread you are using. A dense bread like a sourdough will take longer. I used soft standard bread rolls.');
		n.sub('Whether the eggs are at room temperature or are cold, straight out of the fridge.');

n = new nutrition();
	n.serve = 194;
	n.energy.cals = 415;
	n.fat.g = 20.1;
	n.sfat.g = 9.1;
	n.chol.mg = 222;
	n.Na.mg = 921;
	n.K.mg = 364;
	n.carbs.g = 34.8;
	n.fibre.g = 5.2;
	n.sugar.g = 1.1;
	n.protein.g = 25;
	n.vitA.rdi = '10%';
	n.vitC.rdi = '3%';
	n.Ca.rdi = '30%';
	n.Fe.rdi = '13%';
n.show();


