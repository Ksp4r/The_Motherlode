const recipeData = {"title":"Peanut Biscuits","version":"2.3.1","type":"Dessert","meal":["Dessert","Cookies"],"style":[],"diet":["Vegetarian"],"hero":["Peanuts"],"keyword":[]}

//Version 2.3.1






h = new header(`Peanut Biscuits`,`Dessert`);
	h.add('This old-fashioned biscuit recipe belongs to a friend’s grandmother.');
	h.add('It’s the perfect snack for afternoon tea - thin, crisp and buttery with a bit of crunch. And while salted caramel has been a recent trend, this biscuit, which includes salted peanuts, proves that the combination of saltiness and sweetness is nothing new. It is undoubtedly delicious.');

i = new serving('Yield', 15, 'Biscuits');

i = new info('Derivative','Your Life Choices');

i = new ingredient();
	i.add(80, 'g butter');
	i.add(0.5, ' cup caster sugar');
	i.add(1, ' egg');
	i.add(0.5, ' cup salted peanuts');
	i.add(0.25, ' cup plain flour');
	i.add(0.25, ' cup self-raising flour');

m = new method();
	m.add('Preheat the oven to 180&deg;C. Line 2 baking trays with baking paper.');
	m.add('Melt the butter in a saucepan over medium heat. Remove from heat and beat in the sugar, egg and nuts with a wooden spoon. Sift in the two types of flour and mix thoroughly.');
	m.add('Roll the mixture into walnut-sized balls and put on the trays, leaving room for the biscuits to spread. Flatten gently with a fork and bake for 12 minutes or until golden. Repeat in batches until all the mixture is used.');
	m.add('Let cool on a wire rack and store in an airtight container.');


