const recipeData = {"title":"Secret Frosting","version":"3.0.0","type":"Dessert","meal":["Dessert","Method","Frosting"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Vanilla","Chocolate","Lemon"],"keyword":["Fast"]}

//Version 3.0.0






h = new header(`Secret Frosting`,`Dessert`);
	h.add('This is actually an old fashioned frosting called Ermine Frosting that was traditionally used for Red Velvet Cake. Though not widely known, many consider it far superior to buttercream because its 100% silky smooth, far less sweet and much fluffier - which means you can pipe sky high mounds onto cupcakes and it won’t be sickly sweet.');
	h.add('The texture is like whipped cream but slightly more dense. But while whipped cream deflates within hours, this frosting will hold its shape for days!');
	h.add('Don’t be turned off by the flour - you absolutely cannot taste it at all.');
	h.add('Makes enough to frost 12 cupcakes generously with tall swirls (pictured), or 24 cupcakes swirled on with a knife, or a two or three layer 20 - 23cm cake.');
	
i = new info('Prep Time','20 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 12, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(45, 'g plain flour');
	i.add(200, 'g sugar','adjust to taste, note 1');
	i.add(250, 'ml milk','warmed slightly, full fat best');
	i.add(225, 'g unsalted butter','softened but not too soft!, note 2');
i = new ingredient('Vanilla Frosting:');
	i.add(1.5, ' tsp vanilla extract');
	i.add(1, ' pinch salt');
i = new ingredient('Chocolate Frosting:');
	i.add(1.5, ' tsp vanilla extract');
	i.add(1, ' pinch salt');
	i.add(17, 'g cocoa unsweetened powder','Dutch processed is best');
i = new ingredient('Lemon Frosting:');
	i.add(2.25, ' tsp lemon zest');
	i.add(45, 'ml lemon juice');


m = new method('Making the Thickening Roux:');
	m.add('Place flour and sugar in a large saucepan over medium heat. Cook, stirring constantly, for 30 seconds.');
	m.add('While whisking constantly, slowly pour the milk in. <note-ref>This ensures it’s lump free. As the milk gets hotter, it will start to thicken - stir constantly so the base doesn’t catch.</note-ref>');
	m.add('Cook until the mixture thickens to a thick, dolloping custard. <note-ref>Thicker texture = thicker frosting texture, but won’t make the frosting dense, it’s still fluffy and spreadable but it just makes it sturdier with sharper edges when piped.</note-ref>');
	m.add('Remove from heat and scrape into a bowl. Cover with cling wrap, pressing down onto the surface to prevent a skin from forming.');
	m.add('Cool completely. <note-ref>I leave it on counter for 20 min or so then refrigerate 30 min to speed up but don’t let it get chilled, best at room temp to beat into butter. You can leave in fridge overnight but take it out 1 hour prior to using to remove chill - otherwise it won’t mix well with softened butter.</note-ref>');
m = new method('Making the Frosting:');
	m.add('Place butter in a bowl and use either a handheld beater or stand mixer with whisk attachment to beat for 3 minutes until it’s smooth and changes from yellow to very pale yellow, almost white. <note-ref>Note 3</note-ref>');
	m.add('Now start whipping in the Thickening Roux. On speed 5 (medium), start adding the thick roux one heaped tablespoon at a time. <note-ref>Take about 1 minute to add it all.</note-ref>');
	m.add('Once all added, add your flavouring, <note-ref>except cocoa powder</note-ref>, then whip for 2 - 3 minutes until you can see that it is still enough to hold peaks. Then it’s ready to use! <note-ref>Do not whip more than 4 - 5 minutes, this will activate starch and make it sticky.</note-ref>');
m = new method('Chocolate Flavouring:');
	m.add('Beat in the cocoa powder at the end, just until mixed through.');
	
n = new notes();
	n.add('Caster sugar is ok too. 200g sugar yields a sweet frosting but not overly sweet like buttercream which uses about 500 - 600g equivalent. Can reduce to as little as 100g - then this really does taste like a lightly sweetened whipped cream!');
	n.add('Softened Butter is butter that is at 17&deg;C, which is cooler than you might expect! It should be soft enough that it is pliable so when you poke it, it leaves an indent. But still cool enough so that you don’t end up with shiny grease your your finger.');
	n.write('If your butter gets too soft, the frosting will be too sloppy, the same problem you’d run into with any butter based frosting like buttercream frosting.');
	n.add('Whiteness will depend on the colour of your butter. Economical butter tends to be more yellow so the frosting will have an off white colour. European butters (such as Lurpak) are paler so the frosting will be closer to white.');
	n.write('Ff you really want pure white, you can purchase a frosting whitener and also get clear imitation vanilla essence but the flavour isn’t as good and pure as vanilla extract.');
	n.write('The other trick is to add tiny drops of blue or purple into the frosting. These colours are opposite yellow on the colour wheel so they will offset the yellow tinge. For liquid colouring, use a tiny drop at a time. For gel (more intense), dip a toothpick in and wipe onto the frosting surface.');
	n.write('Frosting can also be tinted. It’s like a really fluffy buttercream, so anything you can do to colour / flavour buttercream, you can do with this frosting!');
	n.add('Notes on storage:');
	n.sub('This frosting is best used straight after making. ');
	n.sub('On cooler days, 22&deg;C or so, frosted cakes, cupcakes etc can stay out on the counter.');
	n.sub('On warmer days, it will need to be refrigerated. The butter is what will make the frosting droop. Take out of fridge 1 - 1.5 hrs before serving so the frosting can soften (it firms up in the fridge due to the butter).');
	n.sub('The flour milk roux can be made the day before and refrigerated overnight, but then take it out of the fridge 1 hour prior to take the chill out of it, you want it at room temperature.');
	n.sub('Can be frozen up to 3 months. Thaw overnight in the fridge');
	
n = new nutrition();
	n.energy.cals = 224;
	n.carbs.g = 20;
	n.protein.g = 1;
	n.fat.g = 16;
	n.sfat.g = 10;
	n.chol.mg = 42;
	n.Na.mg = 11;
	n.K.mg = 35;
	n.fibre.g = 1;
	n.sugar.g = 18;
	n.vitA.IU = 502;
	n.Ca.mg = 27;
	n.Fe.mg = 1;
n.show();


