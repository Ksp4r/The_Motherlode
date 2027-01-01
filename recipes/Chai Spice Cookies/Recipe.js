const recipeData = {"title":"Chai Spice Cookies","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Chai Spice Cookies`,`Dessert`);
	h.add('These soft chai spice cookies are like the bestsnickerdoodles combined with your favorite fall flavors! It uses a homemade chai spice mix to create a warm and comforting cookie.');
	
i = new info('Prep Time', '15 min');
	
i = new info('Cook Time', '7 min');
	
i = new serving('Yield', 36, 'Cookies');
	
i = new info('Derivative', 'Shugary Sweets');
	
{let i = new ingredient('');
	i.add(2.75, ' cup plain flour');
	i.add(2, ' tsp cream of tartar');
	i.add(1, ' tsp bicarb soda');
	i.add(0.5, ' tsp cooking salt');
	i.add(4, ` tsp ${lnk('Chai Spice Mix','Chai Spice')}`);
	i.add(1, ' cup unsalted butter','softened');
	i.add(1, ' cup sugar');
	i.add(0.5, ' cup light brown sugar','packed');
	i.add(2, ' large eggs');
	i.add(1, ' tsp vanilla extract');
i = new ingredient('For the Topping:');
	i.add(0.25, ' cup sugar');
	i.add(1.5, ` tbsp ${lnk('Chai Spice Mix','Chai Spice')}`);

}

m = new method('');
	m.add('In a medium bowl, whisk together the flour, cream of tartar, baking soda, salt, and chai spice.');
	m.add('In a separate large bowl, use an electric mixer to cream butter and sugar until fluffy, about 3 minutes. Add eggs and vanilla and beat an additional 1 - 2 minutes.');
	m.add('Pour the dry ingredients into the butter mixture and mix on low speed just until the flour is incorporated. <note-ref>Do not overmix.</note-ref>');
	m.add('Refrigerate the dough for at least 30 minutes, or overnight. <note-ref>Note 2.</note-ref>');
	m.add('Preheat the oven to 175&deg;C. For the topping, mix the granulated sugar and chai spice in a small bowl.');
	m.add('Scoop the dough into 1&frac12; tablespoon scoops and roll each into a ball. Roll the ball in the topping mixture.');
	m.add('Arrange the balls, about 7.5cm apart, on a cookie sheet. Bake for 7 - 10 minutes, or until the edges of the cookies are just starting to turn brown.');
	m.add('Allow to cool on the cookie sheet for several minutes, then transfer to a wire cooling rack.');
	
n = new notes();
	n.add('Store your chai cookies in an airtight container at room temperature, and they will stay soft and fresh for up to 7 days!');
	n.add('Refrigerating cookie dough solidifies the fat and reduces moisture in the dough. This results in a cookie that has more concentrated flavor, less spread, giving you a great tasting cookie with a soft, chewy texture.');
	n.add('Over measuring your flour will result in a cookie that remains in a ball. If measuring with a cup, spoon the flour into to the cup then level it off, instead of scooping your flour. If your baking soda is old then the cookies will spread too much and they will be flat. Chilling the dough is an important step in helping the cookies spread properly.');
	n.add('Baked cookies placed in a container in the freezer will keep for up to 2 months. You can also freeze cookie dough balls. Thaw them in the refrigerator, roll in topping, and bake according to recipe instructions.');
	n.add('It is important to remove your cookies from the oven when they are still slightly undercooked, to help keep them soft. Bake until the outside edges have just started to brown and the inside looks slightly wet.');
	
n = new nutrition();
	n.serve = '1 cookie';
	n.energy.cals = 121;
	n.carbs.g = 17;
	n.protein.g = 1;
	n.fat.g = 5;
	n.sfat.g = 3;
	n.chol.mg = 24;
	n.Na.mg = 58;
	n.sugar.g = 9;
n.show();
	


