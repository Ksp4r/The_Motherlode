const recipeData = {"title":"Easy Rocky Road","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Easy Rocky Road`,`Dessert`,`It takes just minutes to make my spectacular Rocky Road. This easily made, no-bake slice is popular with adults and children alike. I am sure that once you have made this it will be a regular addition to your repertoire. It is ideal for an afternoon sweet treat, serve with coffee after dinner, make some for a bake sale or package in cellophane bags as very welcome gifts.`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '10 min');

i = new info('Set Time', '2 hrs');

i = new serving('Yield', 10, ' pieces');

i = new info('Derivative', 'Alexandra Cook');

i = new ingredient('');
	i.add(300, 'g chocolate<note-ref>, cut in even pieces, note 1</note-ref>');
	i.add(20, 'g desiccated coconut');
	i.add(80, 'g marshamllows<note-ref>, quartered, note 2</note-ref>');
	i.add(50, 'g peanuts<note-ref>roasted and unsalted</note-ref>');
	i.add(100, 'g glace red cherries<note-ref>, halved</note-ref>');

i = new ingredient('Topping: <note-ref>(Optional)</note-ref>');
	i.add(4, ' white marshmallows<note-ref>, quartered<note-ref>');
	i.add(6, ' glace red cherries<note-ref>, halved</note-ref>');
	i.add(1, ' tsp desiccated coconut');


m = new method('');
	m.add('Line an 18 x 13cm slice tin with baking paper. Place the desiccated coconut, marshmallows, peanuts and glace cherries in a bowl.');
	m.add('Place the chopped chocolate pieces in a bain marie/double boiler or heatproof bowl set over a pan of barely simmering water. <note-ref>Make sure the bowl doesn’t touch the water.</note-ref> Stir with a metal spoon or spatula until the chocolate has almost melted. ');
	m.add('Remove from the heat - the residual heat will melt the remaining chocolate. One the chocolate has melted, leave it for a couple of minutes to cool slightly. <note-ref>See Note 3.</note-ref> Once cooled slightly, pour into the bowl with the marshmallows, coconut, peanuts and cherries.');
	m.add('Stir well so everything is covered in the chocolate. Pour into the prepared tin and flatten down with a spatula or metal spoon. Sprinkle over the topping of marshmallow pieces, glace cherries and desiccated coconut. Place in the fridge for 2 hours or until set.');
	m.add('Cut into 10 pieces using a warm sharp knife. <note-ref>It’s easier to cut if you take it out of the fridge 15-30 minutes before you cut it.</note-ref> Store in the fridge in an airtight container for up to 2 weeks.');

n = new notes();
	n.add('Use the best quality chocolate that you can - this will produce the best result. I like to use a combination of 200g milk and 100g dark chocolate, but if you prefer to use all milk chocolate or all dark chocolate, that is fine. ');
	n.add('If using regular marshmallows, cut them into quarters. Alternatively, use mini marshmallows.');
	n.add('Leave the chocolate to cool for a minute or two before pouring over the marshmallows. If the chocolate is too hot they can begin to melt.');
	n.add('If you prefer, you can melt the chocolate in the microwave - melt at 20 second intervals, stirring after each one.');

n = new nutrition();
	n.serve = '1 piece';
	n.energy.cals = 272;
	n.protein.g = 3;
	n.fat.g = 15;
	n.sfat.g = 8;
	n.chol.mg = 1;
	n.carbs.g = 35;
	n.sugar.g = 24;
	n.fibre.g = 3;
	n.Fe.mg = 2;
	n.Na.mg = 48;
	n.K.mg = 174;
	n.Ca.mg = 15;
n.show();


