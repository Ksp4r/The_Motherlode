const recipeData = {"title":"Potatoes Au Gratin","version":"2.4.0","type":"Main","meal":["Main"],"style":["French"],"diet":["Vegetarian","Nut Free"],"hero":["Potatoes"],"keyword":["All in One","Make Ahead","Simple"]}

//Version 2.4.0






h = new header(`Potatoes Au Gratin`);
	h.add('');

i = new info('Style');

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '1 hr 30 min');

i = new serving('Yield', 10, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(375, 'ml  cream','full fat, note 1');
	i.add(2, ' cloves garlic','minced');
	i.add(30, 'g unsalted butter','melted');
	i.add(1250, 'g starchy potatoes','note 2');
	i.add(1, ' tsp salt');
	i.add(0.25, ' tsp pepper');
	i.add(250, 'g gruyere cheese','freshly grated, note 3');
	i.add(2, ' tsp thyme leaves','fresh highly recommended');

m = new method();
	m.add('Place butter, cream and garlic in a jus and mix until combined.');
	m.add('Preheat the oven to 180&deg;C<note-ref>, standard and fan forced, </note-ref>');
	m.add('Peel the potatoes and slice them 3mm thick');
	m.add('Spread &frac13; of the potatoes in a baking dish<note-ref>, note 4,</note-ref> and pour over &frac13; of the cream mixture. Scatter with &frac13; of the salt, ppepper and thyme. Sprinkle with &frac13; of the cheese');
	m.add('Repeat for the second and third layers.<note-ref> Do not finish with cheese on the top layer, that is added later.</note-ref>');
	m.add('Cover the dish with a lid or foil and bake for 1 hr 15 min or until the potatoes in the middle are soft.<note-ref> Note 5</note-ref>');
	m.add('Remove the foil and top with the remaining cheese. Bake for a further 10 - 15 min until golden and bubbly. Stand for 5 min before serving.');

n = new notes();
	n.add('Any full fat cream works great here. Heavy / Thickened or even a full fat pouring cream are all great.');
	n.add('Sebago ("dirt") potatoes are best in Australia. Russet and Maris Piper also work well.');
	n.add('Gruyere is the best cheese to use as it provides flavour and browns beautifully on top. Can be subbed with your favourite melting cheese: Colby, Havarti, Tasty, Monterey Jack or any other.');
	n.write("Mozzarella also works, but it's better to use a combination of 200g Mozzarella and 100g finely grated parmesan to add flavour."); 
	n.add('This recipe will fill a 1.5L baking dish, but it will fill to the brim so a slightly larger one will be ideal. A 26cm skillet also works well.');
	n.add('Baking time will differ depending on shape, depth, heat retention, oven etc. Use a knife to make sure the middle is soft.');
	n.add('<strong>Make Ahead: </strong>The best way to make ahead is to hold back about &frac12; cup of the cream mixture.');
		n.sub('Bake, covered in foil, then cool with the foil on.');
		n.sub('Pour over the reserved cream and top with cheese. cover with cling wrap and refrigerate.');
		n.sub('Remove from the fridge 1 hr before and reheat, covered in foil, at 180&deg;C for 20 - 30 min or until hot. Remove foil and bake until cheese is golden.');
	n.add('Leftovers will keep for 3 - 4 days in the fridge.');

n = new nutrition();
	n.serve = 110;
	n.energy.cals = 167;
	n.carbs.g = 14.2;
	n.protein.g = 5.7;
	n.fat.g = 10;
	n.sfat.g = 6;
	n.chol.mg = 31;
	n.Na.mg = 281;
	n.K.mg = 364;
	n.fibre.g = 2.1;
	n.sugar.g = 1.6;
	n.vitA.IU = 300;
	n.vitC.mg = 23.1;
	n.Ca.mg = 160;
	n.Fe.mg = 0.7;
	n.show();


