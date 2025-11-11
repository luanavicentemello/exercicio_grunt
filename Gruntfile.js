module.exports = function (grunt) {
  // Configuração das tarefas
  grunt.initConfig({
    // Compilação LESS → CSS
    less: {
      dist: {
        files: {
          'build/styles/style.css': 'build/styles/style.less'
        }
      }
    },

    // Compressão JS → app.min.js
    uglify: {
      dist: {
        files: {
          'build/scripts/app.min.js': ['build/scripts/app.js']
        }
      }
    }
  });

  // Carrega os plugins
  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');

  // Tarefa padrão (roda tudo de uma vez)
  grunt.registerTask('default', ['less', 'uglify']);
};
