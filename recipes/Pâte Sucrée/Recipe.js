const recipeData = {"title":"P√¢te Sucr√©e","version":"1.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`P‚te SucrÈe`,`Method`);
	h.add('If I only had room for one Sweet Tart Crust recipe in my life, this would be it. Called P‚te SucrÈe in French, itís an excellent master pastry for all sweet tarts, such as the Pistachio Pear Tart recipe I shared today. Buttery and not too sweet, flaky but not so crumbly that makes it difficult to eat with a fork. Plus, the dough is extremely easy to work with - easier than shortcrust pastry. Makes enough pastry for a tart tin up to around 24 x 3 cm big.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','30 min');

i = new serving('Yield', 1, 'Shell');
 
i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(220, 'g plain flour');
	i.add(50, 'g soft icing sugar','sifted, note 1');
	i.add(15, 'g almond meal / ground almonds','note 2');
	i.add(0.25, ' tsp salt');
	i.add(100, 'g unsalted butter','softened, 1cm cubes');
	i.add(1, ' large egg','room temperature, 55-60g, note 3');

m = new method('Tart Dough:');
	m.add('Whisk together flour, icing sugar, salt and almond meal in a bowl. Use your fingertips to rub the butter into the dry ingredients until it resembles breadcrumbs. <note-ref> Note 4.</note-ref>');
	m.add('Mix with a rubber spatula until it becomes too hard to stir anymore, then use your hands to bring it together into a dough.');
	m.add('Turn dough out onto a work surface, then knead to bring together into a smooth ball. Flatten into a 2cm thick disc. Wrap with cling wrap and refrigerate for 30 minutes.');

m = new method('Rolling Out:');
	m.add('Unwrap chilled dough. Place on a lightly floured work surface. Roll out into a 32cm round. <note-ref>3mm thick.</note-ref>');

m = new method('Line Tart Tin:');
	m.add('Roll pastry lightly on to a rolling pin. <note-ref>So it wraps around itself.<note-ref> Then unroll it gently over the tart tin.');
	m.add('Adjust the pastry to fit into the tart tin, fitting into the corner, taking care not to stretch it. <note-ref>Causes shrinkage during bake</note-ref>.');
	m.add('Roll the rolling pin over tart tin to trim excess dough. <note-ref>You can use any up to 24 x 3cm.</note-ref>');
	m.add('Prick the base of the pastry 30 times with a fork. <note-ref>Not all the way through - just make a light prick on the surface.</note-ref> Chill pastry in tart tin for 30 minutes.');

m = new method('Baking:');
	m.add('Preheat oven to 200&deg;C. Cover pastry with 2 sheets of baking paper in a "X" arrangement. Fill with baking beads. <note-ref>Or 2 cups dry raw rice or beans.</note-ref>');

m = new method('Blind Baked: ','To be used for tarts that are baked for &gt; 30 minutes once the filling is added into the cooked tart shell.');
	m.add('Bake 15 minutes then remove from oven. Use excess paper to remove baking beads.');
	m.add('Return tart crust to oven for 5 minutes. Pastry should be light golden, crispy on surface, but slighty undercooked inside. <note-ref>Will finish cooking once filled and baked again.</note-ref> ');

m = new method('Fully Baked: ','To be used for tart shells used for raw fillings (ie tart not baked once crust is filled) OR fillings that are baked for &lt; 25 minutes.');
	m.add('Bake 15 minutes then remove from oven. Use excess paper to remove baking beads.');
	m.add('Bake uncovered 10 minutes. <note-ref>This will fully cook the pastry through and give it nice colour which we need as the pastry wonít cook through in less than 25 minutes once filled.</note-ref>');

m = new method('Cool & Use:');
	m.add('Remove then cool in tart tin before filling (this ensures crust stays crispy once filled), then bake again if filling needs to be cooked.');
	m.add('Make ahead up to 3 days, suitable for baking once filled.');

n = new notes();
	m.add('Note for those of you in Australia, this recipe calls for <strong>SOFT Icing Sugar, not Pure Icing Sugar (which sets hard, like for royal icing). The icing sugar packet will be labelled "soft" or "pure" icing sugar.');
	m.add('‚ÄúAlmond meal‚Äù is called ‚Äúground almonds‚Äù in some countries. Not to be confused with ‚Äúalmond flour‚Äù which is more finely ground.');
	m.add('Ensure eggs are at room temperature so they incorporate into the mixture properly (cold eggs into creamed butter can solidify the butter, which is not good!)');
	m.add('Alternatively to rubbing the butter in, you could pulse in a food processor, but I find it therapeutic using hands and also it really doesnít take that long - ~2 min');
	m.add('Crust Keeps 3 days in an airtight container in the fridge (for very warm weather) or pantry (if mild weather). ');
	m.add('Dough can also be made and left in the fridge overnight. Leave out on counter for 20-30 min (or longer if required) to soften slightly so you can roll it out easily.');

n = new nutrition();
n.serve = '1 whole tart shell';
n.energy.cals = 1764;
n.protein.g = 29;
n.fat.g = 96;
n.sfat.g = 54;
n.chol.mg = 379;
n.carbs.g = 199;
n.sugar.g = 52;
n.fibre.g = 7;
n.Fe.mg = 10;
n.Na.mg = 1363;
n.K.mg = 287;
n.Ca.mg = 114;
n.vitA.IU = 2737;
n.show();


