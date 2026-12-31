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
var format_PetaKendalcopycopy_0 = new ol.format.GeoJSON();
var features_PetaKendalcopycopy_0 = format_PetaKendalcopycopy_0.readFeatures(json_PetaKendalcopycopy_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PetaKendalcopycopy_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_PetaKendalcopycopy_0.addFeatures(features_PetaKendalcopycopy_0);var lyr_PetaKendalcopycopy_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_PetaKendalcopycopy_0, 
                style: style_PetaKendalcopycopy_0,
                title: 'Peta Kendal copy copy'
            });

lyr_PetaKendalcopycopy_0.setVisible(true);
var layersList = [baseLayer,lyr_PetaKendalcopycopy_0];
lyr_PetaKendalcopycopy_0.set('fieldAliases', {'WADMKC': 'WADMKC', 'Bawang_Merah_Kendal_2025_bawang_merah_ha': 'Bawang_Merah_Kendal_2025_bawang_merah_ha', });
lyr_PetaKendalcopycopy_0.set('fieldImages', {'WADMKC': 'TextEdit', 'Bawang_Merah_Kendal_2025_bawang_merah_ha': 'TextEdit', });
lyr_PetaKendalcopycopy_0.set('fieldLabels', {'WADMKC': 'no label', 'Bawang_Merah_Kendal_2025_bawang_merah_ha': 'no label', });
lyr_PetaKendalcopycopy_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});