const recipeData = {"title":"Byron Bay Chocolate Chip Cookies","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Byron Bay Chocolate Chip Cookies`,`Dessert`,`This is a copycat of Australiaís most famous Chocolate Chip Cookies - the Byron Bay Milk Choc Chunk Cookies! Just like the real deal, these are big, crunchy, buttery and loaded with a generous amount of chocolate. See reader feedback on the White Chocolate Macadamia which uses the same cookie dough! Good quality milk chocolate for baking is hard to come by, so weíre using dark chocolate here - but if anything, it intensifies the chocolate experience!`);

i = new info('Prep Time', '20 min');

i = new info('Cook Time', '25 min');

i = new serving('Yield', 12, ' big cookies');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
	i.add(175, 'g unsalted butter<note-ref>, softened, Note 1</note-ref>');
	i.add(70, 'g brown sugar');
	i.add(70, 'g caster sugar');
	i.add(0.125, ' tsp salt');
	i.add(2, ' egg yolks<note-ref>, room temperature</note-ref>');
	i.add(2, ' tsp vanilla extract');
	i.add(0.5, ' tsp baking powder');
	i.add(80, 'g rice flour<note-ref>, Note 2</note-ref>');
	i.add(225, 'g plain flour');
	i.add(200, 'g dark / semi-sweet chocolate nblock<note-ref>, chopped quite small, Note 3</note-ref>');


m = new method('');
m.add('Place butter, salt and both sugars in a bowl. Beat on speed 5 for 1 minute until itís soft, creamy and fluffy.');
m.add('Add yolks and vanilla - beat for 1 minute until well incorporated.');
m.add('Add baking powder, rice flour and half the plain flour. Beat until you canít see flour anymore, then add remaining flour and beat again until incorporated.');
m.add('Mixture will be fairly clump and thick, but if you press between your fingers, it should stick together rather than being dry and crumbly.');
m.add('Use a wooden spoon to stir chocolate through.');
m.add('Tip out onto a work surface then press together into a 22cm log. Wrap in cling wrap or paper, twisting to seal the ends.');
m.add('Refrigerate 1.5 - 2 hours.<note-ref> Note 4</note-ref>');

m = new method('Baking:');
m.add('Preheat oven to 200&deg;C.');
m.add('Line 2 trays with baking paper. Put one shelf in the middle of the oven, and the other underneath.');
m.add('Remove dough from fridge and unwrap.');
m.add('Use a serrated knife to slice into 1.75cm slices. Saw carefully through choc chunks. If it falls apart on edges, just press if back together, no big deal. Place 6 on each tray.');
m.add('Bake 10 minutes. Turn oven down to 170&deg;C, switch trays.<note-ref>Note 5</note-ref>');
m.add('Bake for a further 15 minutes until surface is light golden and edges are a bit golden.');
m.add('Remove from oven and cool completely on trays - this makes them crunchy.');

n = new notes();
n.add('You want the butter to be soft so itís easy to whip and become fluffy. Donít let it be on the verge of melting though - thatís too soft, no good for cookies. If itís too cold for the butter to soften by leaving it out on the counter, or you forgot (as I always do), then use this trick: ');
n.add();
n.sub('Cut into 1 cm cubes and place in single layer on small plate');
n.sub('place 2 cups water in a microwave proof jug or bowl. Microwave on high for 2 - 3 minutes until just before boiling');
n.sub('working quickly, remove jug, put plate in microwave and shut door, DO NOT TURN MICROWAVE ON! Leave for 10 minutes - the residual heat in the microwave will soften the butter perfectly!');
n.sub('if still not soft enough (eg cut too big, microwave has lower power), then just repeat (but for round 2, check after a few minutes)');
n.sub('Do not try microwaving the butter - even the greatest experts run a high risk of pockets of melted butter = cookies wonít work!');
n.add('Rice flour gives the cookies a slightly more ‚Äúvelvety‚Äù mouthfeel even though they are crunchy cookies, which is a distinct feature of the Byron Bay Cookies. Find it in Asian stores and the flour aisle of grocery stores (small box). Also used in Shortbread Cookies (for same reason)..with normal flour - cookies are still terrific, texture is just not quite as velvety (but 100% still fantastic).');
n.add('If you use the McKenzieís brand the rice flour isnít ground as finely as flour so you may notice a faint grit in the cookies. Though actually, most normal people donít notice it! For this reason, I prefer using Asian brands as they donít have this problem. However, the faint grit really is a minor, minor thing and itís 100% worth it for the texture benefit you get in the cookie!');
n.add('use any baking chocolate here i.e. chocolate sold in the baking aisle, intended for cooking. Eating chocolate doesnít hold up in the oven - goes a funny texture. Choc blocks are better quality, but chips will be fine too!');
n.add('Chill the dough to make it sliceable, and to stop the cookies from inflating in the oven. If you forget about the dough and it stays in the fridge for way longer, it gets rock hard so leave it out for 20 minutes or so before slicing.');
n.add('Switch trays for even cooking - move the bottom tray up to the middle shelf, and the tray on the middle shelf down to the bottom shelf.');
n.add('30 cm log = 30 cookies x 1cm thick slices. 10 minutes at high temp, then around 8 minutes at the low temp (switch trays). They expand slightly so leave at least 2.5cm between each cookie.');
n.add('Keeps for at least 2 weeks in an airtight container - they stay 100% crunchy, just like theyíre freshly made.');

n = new nutrition();
n.energy = '337cal';
n.protein.v = '4g';
n.fat.v = '19g';
n.sfat.v = '11g';
n.chol.v = '65mg';
n.carbs.v = '38g';
n.sugar.v = '18g';
n.fibre.v = '2g';
n.Fe.v = '2mg';
n.Na.v = '31mg';
n.K.v = '152mg';
n.Ca.v = '34mg';
n.vitA.v = '416IU';
n.show();



