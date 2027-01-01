const recipeData = {"title":"Lemon Cake with Fluffy Lemon Frosting","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Lemon Cake with Fluffy Lemon Frosting`,`Dessert`);
	h.add('This is the Lemon Cake you make when you want to impress. 3 cake layers with a velvety, tender crumb based on my signature ' + lnk('Vanilla Cake') + ' recipe that readers around the world have fallen in love with. Finished with a magic fluffy not-too-sweet lemon frosting.');

i = new info('Prep Time','20 min');

i = new info('Cook Time','30 min');

i = new serving('Yield', 12, 'Slices');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(300, 'g plain flour','or cake flour, note 1');
	i.add(2.5, ' tsp baking powder','note 2');
	i.add(0.25, ' tsp salt');
	i.add(220, 'g egg','shells included, room temperature, note 3');
	i.add(300, 'g caster sugar','or granulated, note 4');
	i.add(115, 'g unsalted butter','cubed 1.5cm');
	i.add(250, 'ml milk','note 5');
	i.add(3, ' tsp vanilla extract','best you can afford, note 6');
	i.add(3, ' tsp vegetable / canola oil','note 7');
	i.add(3, ' tbsp lemon zest');
	i.add(88, 'ml lemon juice');
	i.add(0.25, ' tsp natural lemon extract','recommended but not essential, note 8');
	i.add(lnk('Secret Frosting','Secret Lemon Frosting'));

m = new method('');
	m.add('Preheat oven to 180&deg;C for 20 minutes before starting the batter. <note-ref>Note 9.</note-ref> Place shelf in the middle of the oven.');
	m.add('Grease 3 x 20cm cake pans with butter, then line with baking paper. <note-ref>Note 10 more pan sizes. Best to use cake pan without loose base, if you can.</note-ref>');
	m.add('Whisk flour, baking powder and salt in a large bowl. Set aside.');
	m.add('Beat eggs for 30 seconds on speed 6 of a Stand Mixer fitted with a whisk attachment, or hand beater. With the beater still going, pour the sugar in over 45 seconds. Then beat for 7 minutes on speed 8, or until tripled in volume and white.');
	m.add('While egg is beating, place butter and milk in a heatproof jug and microwave 2 minutes on high to melt butter, or use stove. <note-ref>Do not let milk bubble and boil. Foam is ok. If you do this ahead, cover and keep hot while beating eggs.</note-ref>');
	m.add('When the egg is whipped, scatter &frac13; of the flour across the surface, then beat on Speed 1 for 5 seconds. Add half remaining flour, then mix on Speed 1 for 5 sec. Add remaining flour, then mix on Speed 1 for 5 - 10 sec until the flour is just mixed in. <note-ref>Once you canít see flour, stop straight away.</note-ref>');
	m.add('Pour hot milk, vanilla, lemon juice and zest and oil into the now empty flour bowl. Add about 1 &frac12; cups of the Egg Batter into the Milk-Butter. <note-ref>Donít need to be 100% accurate with amount.</note-ref> Use a whisk to mix until smooth. <note-ref>You can be vigorous here. Will look foamy.</note-ref>');
	m.add('Turn beater back to Speed 1 then pour the Milk mixture into the Egg Batter over 15 seconds, then turn beater off. Scrape down sides and base of bowl. Beat on Speed 1 for 10 seconds. <note-ref>Batter should now be smooth and pourable.</note-ref>');
	m.add('Pour batter into pans. Bang each cake pan on the counter 3 times to knock out big bubbles. <note-ref>Note 10</note-ref>');
	m.add('Bake for 23 minutes or until golden and toothpick inserted into centre comes out clean.');
	m.add('Remove from oven. Cool in cake pans for 15 minutes, then gently turn out onto cooling racks. If using as layer cakes, cool upside down. <note-ref>slight dome will flatten perfectly. Level cake = neat layers.</note-ref>');
	m.add('Flip a cake layer upside down (for level surface). Spread with 3 - 4mm frosting. Top with another upside cake layer, spread with more frosting. Cover with final cake layer then use remaining frosting to cover top and sides.');

n = new notes();
	n.add('Cake flour works just fine with this recipe, but butter and vanilla flavour, and crumb is ever so slightly better using plain flour. Also, cake flour makes the cake surface sweaty and sticky the next day.');
	n.bakingPowder();
	n.add('Caster sugar is finer grained than regular sugar so it dissolves when whipped with the eggs. Regular sugar sometimes doesnít fully dissolve which doesnít affect the cake rise or texture but can leave some very brown sugar specks on the surface / sides. Not a big deal - just visual if serving undecorated.');
	n.write('Please do not reduce sugar - 1 &frac12; cups is minimum required to make the eggs foamy enough to rise.');
	n.add('It is important for eggs to be at room temp as they fluff better when whipped which is key to the fluffy texture of this cake. Also, fresher eggs aerate and rise better. Old eggs donít fluff as well.');
	n.write('Quick way to warm up fridge cold eggs - place in a large bowl, cover with warm tap water (just warm, not hot), leave for 5 minutes. Wipe dry (to avoid residual water dripping into bowl), then use per recipe.');
	n.write('Large eggs are 50 - 55g per egg. This is the industry standard of egg sizes sold as ‚Äúlarge eggs‚Äù in Australia and the US. If your eggs are significantly larger or smaller in size, just weigh your eggs and use 200 - 220g in total (including shell) or 180 - 200g in total excluding shell. This is useful if you need to use a partial egg to make up the total required weight. Just crack eggs, whisk Then pour into a bowl to measure out what you need.');
	n.add('If you sub in a lower fat milk then the texture of the crumb becomes a little less tender. Do not substitute with non-dairy milk, such as soy or almond milk.');
	n.add('Vanilla come in all sorts of qualities. I use Vanilla Extract. Better quality (more expensive) = better flavour, but I think vanilla bean paste is wasted in cakes. ');
	n.add('Just 3 teaspoons of oil makes a noticeable difference to the tenderness of the crumb AND keeps the crumb moist for days.');
	n.add('Use natural lemon extract to give the lemon flavour a slight boost! Comes in small bottles like food colouring. Not essential, but does drive home that lemon flavour in a way you canít achieve using just juice and zest (unless you use way more which compromises cake rise).');
	n.add('30 minutes preheat is recommended to ensure no loss of heat when the oven door is opened. Never use the rapid heat function on your oven for baking, no matter how fancy your oven is!');
	n.cakePans();
	n.write('The batter is quite thin so to ensure no leakage, do not use a cake pan with a loose base. Springform is ok but use butter to firmly fill the gap and for extra insurance, try to cut the paper for the base slightly larger so it goes slightly up the wall.');
	n.write('Donít have 3 cake pans? Fill one 20cm cake pan with &frac23; of the mixture (bake 32 min) and the other with &frac13; (bake 23 min). Split the larger one in half once cool.');
	n.write('If they donít all fit, put 2 on the middle shelf and one on shelf below. Take out top 2 at 23 minutes, then move bottom one up and bake for further 2 minutes.');
	n.add('Knock out big bubbles by banging pan on counter. Bubbles cause irregular holes inside crumb and unsightly bubble brown spots on the surface. Does not burst the tiny bubbles that make the cake rise - they are too small to bang out!');
	n.add(' if not frosting immediately once cooled, cover surface with baking paper (surface gets tacky), then wrap in cling wrap immediately then place in an airtight container. Do not leave it sitting around for hours once cooled, cakes go stale quite quickly. Leave out rather than in fridge, unless itís super hot where you live. Keeps in freezer for 3 months.');
	n.write('Frosted or wrapped unfrosted cake keeps perfectly for 4 days (practically like freshly made). Still good on Day 7 but a bit less moist.');
	n.write('Once frosted, store in fridge - will keep for 4 to 7 days per above - and bring to room temperature before serving. Nobody likes cold stiff frosting - we want it creamy!');

n = new nutrition();
	n.serve = '1 slice + frosting';
	n.energy.cals = 339;
	n.carbs.g = 51;
	n.protein.g = 6;
	n.fat.g = 13;
	n.sfat.g = 7;
	n.chol.mg = 91;
	n.Na.mg = 97;
	n.K.mg = 190;
	n.fibre.g = 1;
	n.sugar.g = 31;
	n.vitA.IU = 434;
	n.Ca.mg = 90;
	n.Fe.mg = 2;
n.show();


