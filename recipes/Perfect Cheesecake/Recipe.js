const recipeData = {"title":"Perfect Cheesecake","version":"2.3.1","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Vegetarian"],"hero":["Cream Cheese"],"keyword":[]}

//Version 2.3.1






h = new header(`Perfect Cheesecake`,`Dessert`);
	h.add('This classic Cheesecake is a tall, ultra-creamy, New York-style cheesecake. Baking with the water bath method is the secret to ensuring the perfect rise with a level top and no cracks.');

i = new info('Prep Time','30 min');

i = new info('Cook Time', '1 hr 30 min');

i = new info('Cool Time','8 hrs');

i = new serving('Yield', 12, 'Slices');

i = new info('Derivative','Natasha’s Kitchen');

i = new ingredient('Crust:');
	i.add(126, 'g graham crackers','crumbled');
	i.add(76, 'g unsalted butter','melted');
	i.add(1, ' tbsp sugar');

i = new ingredient('Cheesecake:');
	i.add(1020, 'g cream cheese','room temperature');
	i.add(250, 'g sugar');
	i.add(6, ' large eggs','room temperature');
	i.add(58, 'g sour cream');
	i.add(0.5, ' tbsp vanilla extract');

m = new method('Prepare the Crust:');
	m.add('Preheat the oven to 175&deg;C. In a medium bowl, combine the graham cracker crumb together with melted butter and sugar and stir until moistened.');
	m.add('Press the mixture into a 22.5cm springform pan, going up the sides slightly. Bake in the center rack for 8 minutes then cool to room temperature.');
	m.add('Place 2 large sheets of extra-wide, heavy-duty foil on the counter. Set the springform pan in the center and fold the foil up the sides of the pan, ensuring there are no rips or holes. Fan the foil out slightly at the tops to keep the rim clear for rising.');

m = new method('Prepare the Cheesecake:');
	m.add('Preheat oven to 230&deg;C. In the bowl of a stand mixer fitted with a paddle attachment, combine cream cheese and sugar. Beat on medium high speed for 5 minutes until completely smooth, scraping down the bowl and attachment as needed.');
	m.add('Reduce speed to medium and add eggs one at a time, letting them incorporate between each addition and scraping down the bowl as needed.');
	m.add('Reduce speed to low, add the sour cream and vanilla and mix just until incorporated. Pour the batter over the cooled crust in the springform pan.');

m = new method('Bake in a Water Bath:');
	m.add('Boil a pot of water. <note-ref>Boil more than you think you’ll need to ensure there’s enough.</note-ref> Set your cheesecake pan in a deep roasting pan. Pour hot water around the edges about halfway up the sides of the springform pan.');
	m.add('Carefully transfer cheesecake to the center rack of the oven and bake for 15 minutes then reduce heat to 105&deg;C and, without opening the door, bake additional 60-75 minutes or until center of cheesecake wobbles slightly when you tap the pan.');
	m.add('Remove cheesecake from the oven and let it rest in the roasting pan with water for 45 minutes then transfer pan to a wire rack to cool completely. Cover pan with plastic wrap and chill in the refrigerator overnight to fully set before slicing.');

n = new notes();
	n.add('For best results, be sure to bake in a conventional oven, not fan forced.');

n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 510;
	n.fat.g = 39;
	n.sfat.g = 21;
	n.chol.mg = 192;
	n.Na.mg = 378;
	n.K.mg = 179;
	n.carbs.g = 34;
	n.fibre.g = 1;
	n.sugar.g = 27;
	n.protein.g = 9;
	n.vitA.IU = 1454;
	n.Ca.mg = 112;
	n.Fe.mg = 1;
n.show();


