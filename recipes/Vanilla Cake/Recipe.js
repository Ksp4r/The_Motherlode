const recipeData = {"title":"Vanilla Cake","version":"2.3.1","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Vanilla"],"keyword":[]}

//Version 2.3.1






h = new header(`Vanilla Cake`,`Dessert`);
	h.add('Your classic vanilla butter cake but with Japanese techniques applied for the most plush, soft and moist yellow cake like you’ve never had before. This professional bakery style cake stays fresh and moist for 4 days — that’s unheard of!');
	h.add('This is THE Vanilla Cake recipe for all occasions — from layer cakes to birthday cakes, Victoria Sponge to strawberry shortcake … the possibilities are endless…..');

i = new info('Prep Time','20 min');

i = new info('Cook Time','30 min');

i = new info('Cool Time','2 hrs');

i = new serving('Yield', 10, 'Slices');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(300, 'g plain flour','note 1');
	i.add(2.5, ' tsp baking powder','note 2');
	i.add(0.25, ' tsp salt');
	i.add(4, ' large eggs','~55g each, room temperature, note 3');
	i.add(300, 'g caster sugar','regular ok, note 4');
	i.add(115, 'g unsalted butter','cubed 1.5cm');
	i.add(250, 'ml milk','note 5');
	i.add(3, ' tsp vanilla extract','the best you can afford, ntoe 6');
	i.add(3, ' tsp vegetable / canola oil','note 7');
	i.add(lnk('Vanilla Buttercream Frosting'),'note 8');
	
m = new method('Prepare the Batter:');
	m.add('Preheat oven to 180&deg;C for 20 minutes before starting the batter. <note-ref>Note 9.</note-ref>');
	m.add('Grease 2 x 20cm cake pans with butter, then line with baking paper. <note-ref>Note 10 for more pan sizes. Best to use a cake pane without a loose base.</note-ref>');
	m.add('Whisk together flour, baking powder and salt in a large bowl and set aside.');
	m.add('Beat the eggs for 30 seconds on speed 6 of a stand mixer fitted with the whisk attachment, or hand beater. With the beater still going, pour in the sugar over 45 seconds.');
	m.add('Beat the egg mixture for 7 minutes on speed 8, or until white and tripled in volume. While the egg is beating, place butter and milk in a heatproof juc and microwave for 2 minutes on high, <note-ref>or use the stove,</note-ref> to melt the butter. <note-ref>Do not let the milk bubble and boil, foam is ok. Do not do this ahead and let the milk cool, as this affects the rise.</note-ref>');
	m.add('Once the egg is whipped, scatter &frac13; of the flour accross the surface, then beat on speed 1 for 5 seconds. Add &frac12; the remaining flour and mix on speed 1 for 5 seconds. Add the remaining flour and mix on speed 1 for 5 - 10 seconds until the flour is just mixed in. <note-ref>Once you can’t see the flour, stop right away.</note-ref>');
	m.add('Pour the hot milk, vanilla and oil into the now empty flour bowl and add 1&frac12; cups of the egg batter. <note-ref>Don’t need to be 100% accurate with measurements.</note-ref> Use a whisk to mix until smooth. <note-ref>You can be vigorous here, it will look foamy.</note-ref>');
	m.add('Turn the beater back on speed 1 and pour the milk mixture into the egg batter over 15 seconds, then turn the beater off.');
	m.add('Scrape down the sides and base of the bowl. Beat on speed 1 for 10 seconds. <note-ref>The batter should now be smooth and pourable.</note-ref>');

m = new method('Bake, Cool & Frost:');
	m.add('Pour the batter into the pans. Bang each pan on the counter 3 times to knock out big bubbles. <note-ref>Note 11.</note-ref>');
	m.add('Bake on the center rack for 30 minutes or until golden and a toothpick comes out clean.');
	m.add('Remove from the oven and let cool in the cake pans for 15 minutes, then gently turn out onto cooling racks. <note-ref>If using for layer cakes, cool upside down. The slight dome will flatten perfectly, resulting in a level cake with neat layers.</note-ref>');
	m.add('Frost with frosting of choice, or cream and fresh berries or jam.');

n = new notes();
	n.add('Cake flour works just fine with this recipe, but butter and vanilla flavour, and crumb is ever so slightly better using plain  / all-purpose flour. Also, cake flour makes the cake surface sweaty and sticky the next day.');
	n.bakingPowder();
	n.eggs();
		n.write('It is important that the eggs are room temperature as they fluff better when whipped which is key to the fluffy texture of this cake. Also, fresher eggs aerate better, which gives a better rise. Old eggs simply don’t fluff as well.');
		n.write('To warm up fridge cold eggs, place in a large bowl, cover with warm tap water (just warm, not hot) and leave for 5 minutes. Wipe dry (to avoid residual water dripping into bowl), then use per recipe.');
	n.add('Caster sugar are finer grains than regular sugar so it dissolves when whipped with the eggs. Regular sugar sometimes doesn’t fully dissolve which doesn’t affect the cake rise or texture but can leave some small brown sugar specks on the surface. Not a big deal – just visual if serving undecorated.');
	n.add('If you use lower fat milk then the texture of the crumb becomes a little less tender. Do not substitute with non-dairy milk, such as soy or almond milk.');
	n.add('Vanilla come in all sorts of qualities. I use Vanilla Extract. Better quality (more expensive) gives better flavour, but I think vanilla bean paste is wasted in cakes. ');
	n.add('Just 3 teaspoons of oil makes a noticeable difference to the tenderness of the crumb AND keeps the crumb moist for days.');
	n.frosting();
	n.add('30 minutes preheat is recommended to ensure no loss of heat when the oven door is opened. Never use the rapid heat function on your oven for baking, no matter how fancy your oven is!');
	n.cakePans();
		n.write('The batter is quite thin so to ensure no leakage, best not to use a cake pan with a loose base or a springform pan. If that’s all you’ve got, then use butter to firmly fill the gap (this should be enough – I had no leakage when I did this) and for extra insurance, try to cut the paper for the base slightly larger so it goes slightly up the wall.');
	n.add('Perfect golden sides and base can be achieved by greasing generously with butter then dusting the base and sides with flour. However, the base will occasionally stick and some of the golden skin comes off. It’s much safer to use baking paper.');
	n.add('Banging cake pans on the counter will knock out big air bubbles in the batter that causes unsightly bubble brown spots on the surface and irregular holes in the crumb. It does not burst the tiny bubbles that make the cake rise – they are too small to bang out!');
	n.add('If not frosting immediately once cooled, cover surface with baking paper (so it doesn’t stick to cling wrap) then wrap in cling wrap immediately then place in an airtight container. Do not leave it sitting around for hours once cooled, cakes go stale quite quickly. Leave out rather than in fridge, unless it’s super hot where you live. Keeps in freezer for 3 months.');
		n.write('Frosted or wrapped unfrosted cake keeps perfectly for 4 days (as in, practically freshly made). Still good on Day 7 but a bit less moist. Keeps better if frosted because it seals the moisture in. If frosted with buttercream, it can stay out on counter and is better stored this way unless it’s hot where you are (in which case refrigerate but take out of fridge a good hour before serving. Nobody likes cold buttercream frosting or cake!) Avoid pre slicing – the area most prone to drying cake out is the cut sides.');
	n.add('If the frosting becomes too sloppy / soft because the butter was too soft or your kitchen is too warm (eg. Aussie summer), just refrigerate 10 minutes (remove paddle attachment and stick it in the bowl) then whip again to re-fluff.');
	
n = new nutrition();
	n.serve = '1 slice';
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
	n.Va = 90;
	n.Fe.mg = 2;
n.show();


