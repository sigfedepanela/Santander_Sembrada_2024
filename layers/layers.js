var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 0.660000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Departamento_Santander_1 = new ol.format.GeoJSON();
var features_Departamento_Santander_1 = format_Departamento_Santander_1.readFeatures(json_Departamento_Santander_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamento_Santander_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_Santander_1.addFeatures(features_Departamento_Santander_1);
var lyr_Departamento_Santander_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_Santander_1, 
                style: style_Departamento_Santander_1,
                popuplayertitle: 'Departamento_Santander',
                interactive: true,
    title: 'Departamento_Santander<br />\
    <img src="styles/legend/Departamento_Santander_1_0.png" /> 0 - 0<br />\
    <img src="styles/legend/Departamento_Santander_1_1.png" /> 1 - 140<br />\
    <img src="styles/legend/Departamento_Santander_1_2.png" /> 140 - 515<br />\
    <img src="styles/legend/Departamento_Santander_1_3.png" /> 515 - 1170<br />\
    <img src="styles/legend/Departamento_Santander_1_4.png" /> 1170 - 1870<br />\
    <img src="styles/legend/Departamento_Santander_1_5.png" /> 1870 - 2698<br />' });
var group_Departamentos_Capas = new ol.layer.Group({
                                layers: [lyr_Departamento_Santander_1,],
                                fold: 'open',
                                title: 'Departamentos_Capas'});

lyr_GoogleHybrid_0.setVisible(true);lyr_Departamento_Santander_1.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,group_Departamentos_Capas];
lyr_Departamento_Santander_1.set('fieldAliases', {'fid': 'fid', 'No.': 'No.', 'OBJECTID': 'OBJECTID', 'MpCodigo': 'Código del municipio', 'MpNombre': 'Nombre del municipio', 'MpArea': 'MpArea', 'MpNorma': 'MpNorma', 'MpCategor': 'MpCategor', 'MpAltitud': 'MpAltitud', 'Restriccion': 'Restriccion', 'Depto': 'Depto', ' Área_Sembrada_(ha)': 'Área Sembrada (Hectáreas)', ' Área_Cosechada_(ha)': 'Área Cosechada (Hectáreas)', 'Producción_(ton)': 'Producción (Toneladas)', 'Rendimiento_(ton/ha)': 'Rendimiento (Toneladas/Hectárea)', });
lyr_Departamento_Santander_1.set('fieldImages', {'fid': 'TextEdit', 'No.': 'Range', 'OBJECTID': 'TextEdit', 'MpCodigo': 'TextEdit', 'MpNombre': 'TextEdit', 'MpArea': 'TextEdit', 'MpNorma': 'TextEdit', 'MpCategor': 'Range', 'MpAltitud': 'Range', 'Restriccion': 'TextEdit', 'Depto': 'TextEdit', ' Área_Sembrada_(ha)': 'TextEdit', ' Área_Cosechada_(ha)': 'TextEdit', 'Producción_(ton)': 'TextEdit', 'Rendimiento_(ton/ha)': 'TextEdit', });
lyr_Departamento_Santander_1.set('fieldLabels', {'fid': 'hidden field', 'No.': 'inline label - visible with data', 'OBJECTID': 'hidden field', 'MpCodigo': 'inline label - visible with data', 'MpNombre': 'inline label - visible with data', 'MpArea': 'hidden field', 'MpNorma': 'hidden field', 'MpCategor': 'hidden field', 'MpAltitud': 'hidden field', 'Restriccion': 'hidden field', 'Depto': 'hidden field', ' Área_Sembrada_(ha)': 'inline label - visible with data', ' Área_Cosechada_(ha)': 'hidden field', 'Producción_(ton)': 'hidden field', 'Rendimiento_(ton/ha)': 'hidden field', });
lyr_Departamento_Santander_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});