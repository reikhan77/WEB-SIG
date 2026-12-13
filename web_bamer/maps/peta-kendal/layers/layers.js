var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM DE',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'http://tile.openstreetmap.de/tiles/osmde/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors,<a href="http://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>'})]
    })
})
]
});
var format_PetaKendalPolosan_0 = new ol.format.GeoJSON();
var features_PetaKendalPolosan_0 = format_PetaKendalPolosan_0.readFeatures(json_PetaKendalPolosan_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PetaKendalPolosan_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_PetaKendalPolosan_0.addFeatures(features_PetaKendalPolosan_0);var lyr_PetaKendalPolosan_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_PetaKendalPolosan_0, 
                style: style_PetaKendalPolosan_0,
    title: 'Peta Kendal Polosan<br />\
    <img src="styles/legend/PetaKendalPolosan_0_0.png" /> Boja<br />\
    <img src="styles/legend/PetaKendalPolosan_0_1.png" /> Brangsong<br />\
    <img src="styles/legend/PetaKendalPolosan_0_2.png" /> Cepiring<br />\
    <img src="styles/legend/PetaKendalPolosan_0_3.png" /> Gemuh<br />\
    <img src="styles/legend/PetaKendalPolosan_0_4.png" /> Kaliwungu<br />\
    <img src="styles/legend/PetaKendalPolosan_0_5.png" /> Kaliwungu Selatan<br />\
    <img src="styles/legend/PetaKendalPolosan_0_6.png" /> Kangkung<br />\
    <img src="styles/legend/PetaKendalPolosan_0_7.png" /> Kendal<br />\
    <img src="styles/legend/PetaKendalPolosan_0_8.png" /> Limbangan<br />\
    <img src="styles/legend/PetaKendalPolosan_0_9.png" /> Ngampel<br />\
    <img src="styles/legend/PetaKendalPolosan_0_10.png" /> Pageruyung<br />\
    <img src="styles/legend/PetaKendalPolosan_0_11.png" /> Patean<br />\
    <img src="styles/legend/PetaKendalPolosan_0_12.png" /> Patebon<br />\
    <img src="styles/legend/PetaKendalPolosan_0_13.png" /> Pegandon<br />\
    <img src="styles/legend/PetaKendalPolosan_0_14.png" /> Plantungan<br />\
    <img src="styles/legend/PetaKendalPolosan_0_15.png" /> Ringinarum<br />\
    <img src="styles/legend/PetaKendalPolosan_0_16.png" /> Rowosari<br />\
    <img src="styles/legend/PetaKendalPolosan_0_17.png" /> Singorojo<br />\
    <img src="styles/legend/PetaKendalPolosan_0_18.png" /> Sukorejo<br />\
    <img src="styles/legend/PetaKendalPolosan_0_19.png" /> Weleri<br />\
    <img src="styles/legend/PetaKendalPolosan_0_20.png" /> <br />'
        });

lyr_PetaKendalPolosan_0.setVisible(true);
var layersList = [baseLayer,lyr_PetaKendalPolosan_0];
lyr_PetaKendalPolosan_0.set('fieldAliases', {'WADMKC': 'WADMKC', });
lyr_PetaKendalPolosan_0.set('fieldImages', {'WADMKC': 'TextEdit', });
lyr_PetaKendalPolosan_0.set('fieldLabels', {'WADMKC': 'no label', });
lyr_PetaKendalPolosan_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});