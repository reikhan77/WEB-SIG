var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM DE',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'https://tile.openstreetmap.de/tiles/osmde/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors,<a href="http://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>'})]
    })
})
]
});
var format_luas_panen_0 = new ol.format.GeoJSON();
var features_luas_panen_0 = format_luas_panen_0.readFeatures(json_luas_panen_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_luas_panen_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_luas_panen_0.addFeatures(features_luas_panen_0);var lyr_luas_panen_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_luas_panen_0, 
                style: style_luas_panen_0,
    title: 'luas_panen<br />\
    <img src="styles/legend/luas_panen_0_0.png" /> Rendah (21-100 ha)<br />\
    <img src="styles/legend/luas_panen_0_1.png" /> Sangat Rendah (1-20 ha)<br />\
    <img src="styles/legend/luas_panen_0_2.png" /> Sedang (101-300 ha)<br />\
    <img src="styles/legend/luas_panen_0_3.png" /> Tidak Ada (0 ha)<br />\
    <img src="styles/legend/luas_panen_0_4.png" /> Tinggi (>300 ha)<br />'
        });var format_BatasKecamatan_1 = new ol.format.GeoJSON();
var features_BatasKecamatan_1 = format_BatasKecamatan_1.readFeatures(json_BatasKecamatan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatan_1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_BatasKecamatan_1.addFeatures(features_BatasKecamatan_1);var lyr_BatasKecamatan_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_BatasKecamatan_1, 
                style: style_BatasKecamatan_1,
    title: 'Batas Kecamatan<br />\
    <img src="styles/legend/BatasKecamatan_1_0.png" /> Boja<br />\
    <img src="styles/legend/BatasKecamatan_1_1.png" /> Brangsong<br />\
    <img src="styles/legend/BatasKecamatan_1_2.png" /> Cepiring<br />\
    <img src="styles/legend/BatasKecamatan_1_3.png" /> Gemuh<br />\
    <img src="styles/legend/BatasKecamatan_1_4.png" /> Kaliwungu<br />\
    <img src="styles/legend/BatasKecamatan_1_5.png" /> Kaliwungu Selatan<br />\
    <img src="styles/legend/BatasKecamatan_1_6.png" /> Kangkung<br />\
    <img src="styles/legend/BatasKecamatan_1_7.png" /> Kendal<br />\
    <img src="styles/legend/BatasKecamatan_1_8.png" /> Limbangan<br />\
    <img src="styles/legend/BatasKecamatan_1_9.png" /> Ngampel<br />\
    <img src="styles/legend/BatasKecamatan_1_10.png" /> Pageruyung<br />\
    <img src="styles/legend/BatasKecamatan_1_11.png" /> Patean<br />\
    <img src="styles/legend/BatasKecamatan_1_12.png" /> Patebon<br />\
    <img src="styles/legend/BatasKecamatan_1_13.png" /> Pegandon<br />\
    <img src="styles/legend/BatasKecamatan_1_14.png" /> Plantungan<br />\
    <img src="styles/legend/BatasKecamatan_1_15.png" /> Ringinarum<br />\
    <img src="styles/legend/BatasKecamatan_1_16.png" /> Rowosari<br />\
    <img src="styles/legend/BatasKecamatan_1_17.png" /> Singorojo<br />\
    <img src="styles/legend/BatasKecamatan_1_18.png" /> Sukorejo<br />\
    <img src="styles/legend/BatasKecamatan_1_19.png" /> Weleri<br />\
    <img src="styles/legend/BatasKecamatan_1_20.png" /> <br />'
        });

lyr_luas_panen_0.setVisible(true);lyr_BatasKecamatan_1.setVisible(true);
var layersList = [baseLayer,lyr_luas_panen_0,lyr_BatasKecamatan_1];
lyr_luas_panen_0.set('fieldAliases', {'WADMKC': 'WADMKC', 'Bawang_Merah_Kendal_2025_bawang_merah_ha': 'Bawang_Merah_Kendal_2025_bawang_merah_ha', 'kelas': 'kelas', });
lyr_BatasKecamatan_1.set('fieldAliases', {'WADMKC': 'WADMKC', });
lyr_luas_panen_0.set('fieldImages', {'WADMKC': 'TextEdit', 'Bawang_Merah_Kendal_2025_bawang_merah_ha': 'TextEdit', 'kelas': 'TextEdit', });
lyr_BatasKecamatan_1.set('fieldImages', {'WADMKC': 'TextEdit', });
lyr_luas_panen_0.set('fieldLabels', {'WADMKC': 'no label', 'Bawang_Merah_Kendal_2025_bawang_merah_ha': 'no label', 'kelas': 'no label', });
lyr_BatasKecamatan_1.set('fieldLabels', {'WADMKC': 'no label', });
lyr_BatasKecamatan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});