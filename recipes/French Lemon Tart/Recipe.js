const recipeData = {"title":"French Lemon Tart","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`French Lemon Tart`,`Dessert`,`This is an elegant, classic French Lemon Tart recipe thatís totally straightforward to make. The lemon tart filling is my ideal version: smooth and melt-in-your-mouth creamy, and not too sweet or too sour (like so many recipes seem to be??!). itís set just enough so you can cut neat slices. The tart crust is a french sweet tart crust called` + lnk(`P‚te SucrÈe`,`P‚te SucrÈe`) + `. Itís tastier and easier than the usual shortcrust. This is the only tart crust recipe you will ever need! <br/><strong>IMPORTANT:</strong> Readers have had problems with butter splitting in the lemon curd. This occurs if heat is too strong. Please use low heat, as per recipe directions! `);

i = new info('Prep Time', '10 min');

 i = new info('Cook Time', '15 min');

 i = new serving('Yield', 12, 'Slices');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
i.add(1, ' ' + lnk('P‚te SucrÈe','P‚te SucrÈe') + '<note-ref>, or store bought 23cm sweet pie / tart crust</note-ref>');
i.add(1, ' tbsp lemon zest<note-ref>, 1 lemonís worth</note-ref>');
i.add(125, 'ml lemon juice<note-ref>, 1-2 lemons</note-ref>');
i.add(150, 'g sugar');
i.add(170, 'g  unsalted butter<note-ref>, 1cm cubes</note-ref>');
i.add(3, ' large eggs<note-ref>, note 1</note-ref>');
i.add(3, ' large egg yolkes');

m = new method('Crust:');
m.add('Make the ' + lnk('P‚te SucrÈe','P‚te SucrÈe') + ', including blind baking the empty tart crust. Allow to fully cool before filling <note-ref>(to ensure it wonít go soggy)</note-ref>.');

m = new method('Tart Filling:');
m.add('Preheat the oven to 180&deg;C. Put all ingredients in a medium saucepan and whisk to combine.');
m.add('Place the saucepan on the stove over low / medium low heat. Whisk constantly, especially as the butter is melting, to ensure it Doesnít split. Keeping stirring until the mixture thickens enough to visibly mound <note-ref>(holds its shape briefly)</note-ref> on the surface when dolloped - about 5 minutes, though it might take longer depending on stove strength, saucepan heat retention etc. <note-ref>donít take it off the stove until itís thick enough otherwise the Filling wonít set.</note-ref>');
m.add('Strain into a bowl using a fine mesh strainer. Pour into tart shell and smooth the filling surface using an offset spatula or similar.');
m.add('Bake for 5 minutes. It will still be a soft custard when you touch it but not liquidity. It will set more when cooled so itís sliceable.');
m.add('Cool tart fully to allow it to set before slicing to serve.');
m.add('Decorate if desired with lemon slices, edible flowers or raspberries. Else pipe on dollops of whipped cream or dust with icing sugar!');

n = new notes();
n.add('50 - 55g per egg is the industry standard of sizes sold as ‚Äúlarge eggs‚Äù in Australia and the US, as labelled on the carton. If your eggs are significantly larger or smaller in size, just weigh different eggs and use 150 - 165g including shell or 135 - 150g excluding shell.<note-ref>This is useful if you need to use a partial egg to make up the total required weight. Crack eggs, beat whites and yolks together, THEN pour into a bowl to measure out what you need.</note-ref>');
n.add('This recipe requires 3 whole eggs + 3 additional egg yolkes.');
n.add('The filling fills a 24 x 3cm tart crust so the lemon filling is about 1.5cm deep. <note-ref>Traditionally the filling of French lemon tarts is quite thin - not as thick as, for example, Lemon Meringue Pie.</note-ref> For a tart, a thinner filling looks more elegant. Thereís also the right ratio of filling to tart crust in each bite, bearing in mind this is a plain lemon tart. ');
n.add('Keeps up to 4 days in the fridge in a sealed container. Eat cold or better still, at room temperature.');

n = new nutrition();
n.serve = '1 slice <note-ref>(filling only)</note-ref>';
n.energy = '183cal';
n.protein.v = '3g';
n.fat.v = '13g';
n.sfat.v = '8g';
n.chol.v = '112mg';
n.carbs.v = '13g';
n.sugar.v = '13g';
n.fibre.v = '1g';
n.Fe.v = '1mg';
n.Na.v = '33mg';
n.K.v = '45mg';
n.Ca.v = '17mg';
n.vitA.v = '470IU';
n.vitC.v = '5mg';
n.show();


