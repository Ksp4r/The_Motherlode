const recipeData = {"title":"Italian Almond Cookies","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Italian Almond Cookies`,`Dessert`);
	h.add('These lovely little Italian cookies have a beautiful chewy texture and bursting with almond flavour. And because they’re gluten free and dairy free, everyone can enjoy them!');
	h.add('The almond sliver coating is something I copied from an Italian bakery in Sydney. It gives the cookie a great textural finish and makes it less fragile. Without it, you need to handle the cookie with care, and to me it feels less like a cookie because the crust is quite soft.');
	h.add('These cookies are traditionally studded with dried cherries but other similar dried fruit will work in a pinch eg cranberries, or even raisins.');
	
i = new info('Prep Time', '15 min');
	
i = new info('Cook Time', '15 min');
	
i = new serving('Yield', 20, 'Cookies');
	
i = new info('Derivative','RecipeTin Eats');
	
i = new ingredient('');
	i.add(180, 'g almond meal','or blanched ground almonds, note 1');
	i.add(110, 'g caster sugar','normal sugar also ok');
	i.add(2, ' tsp lemon zest');
	i.add(3, ' drops natural almond extract');
	i.add(0.125, ' tsp salt');
	i.add(60, 'g dried cherries','chopped, note 2');
	i.add(2, ' large egg whites','room temperature, note 3');
	i.add(2, ' tsp honey');
	
i = new ingredient('Almond Coating: ','(optional, note 4)');
	i.add(1, ' large egg white');
	i.add(150, 'g flaked almonds');
	
m = new method('');
	m.add('Preheat oven to 190&deg;C. Line 2 trays with baking paper.');
	m.add('Place the almond meal, sugar, zest, almond extract and salt in a bowl. Whisk together until zest and almond extract is evenly distributed. Add the cherries and set aside');
	m.add('Using an electric mixer or a whisk, beat the egg whites and honey to soft peaks. <note-ref>About 2 minutes on Speed 8 of a handheld beater, or 1&frac12; minutes on Speed 6 of a stand mixer.</note-ref>');
	m.add('Fold the beaten egg whites gently into the almond mixture. You will seemingly knock most of the air out of the meringue, that’s ok! You actually haven’t.');
	
m = new method('Forming Cookies & Coating:');
	m.add('Place egg white in a small bowl and whisk with a fork until foamy. Place flaked almonds in another bowl.');
	m.add('Scoop up about 1 tablespoon of the mixture and shape into a rough 2.5cm ball.<note-ref> I do this using 2 eating spoons - we don’t need perfect balls here.</note-ref>');
	m.add('Drop the ball into foamy egg whites. Use 2 forks to turn to coat, then pick up and place in the flaked almonds.');
	m.add('Coat cookies with the almonds, pressing them on to cover as completely as you can. <note-ref>Don’t worry if you get some double layers or pieces sticking out - no need to be neat or thorough here!</note-ref>');
	m.add('Place on prepared tray 2.5cm apart. Bake for 13 - 15 minutes until golden brown. <note-ref>Start checking at 12 minutes to be sure the nuts aren’t burning</note-ref>');
	m.add('Transfer to rack to cool completely before serving.');
	
n = new notes();
	n.add('Almond meal (ground almond) is finely blitzed raw, whole almonds in powder form, used in place of flour to add a beautifully nutty flavour to cakes, makes them ultra moist and also gluten-free. Find it in the dried fruit and nut section or health food section of grocery stores.');
	n.write('Making your own using 250g whole, raw unsalted almonds, blitzed until powdered.');
	n.add('Dried cherries are optional, and not strictly authentic / common. I include it because this recipe is based on a Yotam Ottolenghi recipe which has it.'); 	n.write('Substitute with cranberries. Or other similar coloured dried fruit, like raisins.');
	n.add('Large eggs are industry standard, labelled as such on egg cartons. 55 - 60g each. Separate the egg whites from yolks while eggs are fridge cold, as it’s easier. Then leave the whites in a bowl for 15 minutes to take the fridge chill out of them, because they whip up better.');
	n.add('Almond coating is something I copied from an Italian bakery which gives the cookies a nice crunchy exterior. Without, they are fairly fragile so you need to handle with care, and they get softer with time. But it’s not common to see with the traditional Italian Almond Cookies, so it’s optional.');
	n.add('Store in an airtight container. They last up to 10 days in a storage container or can be frozen');
	
n = new nutrition();
	n.serve = '1 Cookie';
	n.energy.cals = 127;
	n.carbs.g = 11;
	n.protein.g = 4;
	n.fat.g = 8;
	n.sfat.g = 1;
	n.Na.mg = 20;
	n.K.mg = 44;
	n.fibre.g = 2;
	n.sugar.g = 8;
	n.vitA.IU = 108;
	n.vitC.mg = 1;
	n.Ca.mg = 41;
	n.Fe.mg = 1;
n.show();
	


