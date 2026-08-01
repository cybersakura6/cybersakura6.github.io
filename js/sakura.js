(function() {
    var RENDERER = {
        INIT_SYMBOL_COUNT: 25, // 屏幕上的十字架数量
        
        init: function() {
            this.setParameters();
            this.rebuildBuffers();
            this.createCrosses();
            this.render();
        },
        
        setParameters: function() {
            this.$container = document.body;
            this.width = window.innerWidth;
            this.height = window.innerHeight;
            this.crosses = [];
            this.canvas = document.createElement('canvas');
            this.canvas.style.position = 'fixed';
            this.canvas.style.top = '0';
            this.canvas.style.left = '0';
            this.canvas.style.pointerEvents = 'none';
            this.canvas.style.zIndex = '99999'; // 确保在最上层
            this.canvas.width = this.width;
            this.canvas.height = this.height;
            document.body.appendChild(this.canvas);
            this.context = this.canvas.getContext('2d');
        },
        
        rebuildBuffers: function() {
            this.context.clearRect(0, 0, this.width, this.height);
        },
        
        createCrosses: function() {
            for (var i = 0; i < this.INIT_SYMBOL_COUNT; i++) {
                this.crosses.push(new CROSS(this));
            }
        },
        
        render: function() {
            this.rebuildBuffers();
            for (var i = this.crosses.length - 1; i >= 0; i--) {
                this.crosses[i].render(this.context);
            }
            requestAnimationFrame(this.render.bind(this));
        }
    };
    
    var CROSS = function(renderer) {
        this.renderer = renderer;
        this.init();
    };
    
    CROSS.prototype = {
        init: function() {
            this.x = Math.random() * this.renderer.width;
            this.y = Math.random() * this.renderer.height - this.renderer.height;
            this.size = Math.random() * 18 + 18; // 18px 到 36px 之间
            this.vx = Math.sin(Math.random() * Math.PI) * 1.5 - 0.75; // S型摇摆下落
            this.vy = Math.random() * 1.5 + 1.2; // 稍快、有气势的下落速度
            this.rotation = Math.random() * Math.PI * 2;
            this.rotateSpeed = (Math.random() - 0.5) * 0.03; // 缓慢立体旋转
            
            // 呼吸发光动画参数
            this.glow = 0;
            this.glowSpeed = Math.random() * 0.05 + 0.02;
            
            // 随机金色与白色搭配
            var colors = [
                { text: '#FFF8DC', glow: '#FFD700' }, // 圣光金
                { text: '#FFFFFF', glow: '#00BFFF' }, // 极光白
                { text: '#FFE4B5', glow: '#FF8C00' }  // 耀光金
            ];
            this.colorScheme = colors[Math.floor(Math.random() * colors.length)];
            this.text = '✝';
        },
        
        // 核心：绘制带发光与光晕效果的炫酷十字架
        drawCross: function(context, x, y, size, colorScheme, text) {
            context.save();
            context.translate(x, y);
            context.rotate(this.rotation);
            
            // 计算发光强度（呼吸灯效果）
            var currentGlow = Math.abs(Math.sin(this.glow)) * 15 + 5;
            
            // 开启外发光/圣光效果
            context.shadowColor = colorScheme.glow;
            context.shadowBlur = currentGlow;
            
            context.font = 'bold ' + size + 'px "Segoe UI Symbol", "Arial", sans-serif';
            context.fillStyle = colorScheme.text;
            context.textAlign = 'center';
            context.textBaseline = 'middle';
            
            // 绘制主体
            context.fillText(text, 0, 0);
            
            // 双重叠加发光增强炫酷感
            context.shadowBlur = currentGlow * 1.8;
            context.fillText(text, 0, 0);
            
            context.restore();
        },
        
        render: function(context) {
            this.x += Math.sin(this.y * 0.01) * 0.8 + this.vx; // 增加优雅的平滑摇擺轨迹
            this.y += this.vy;
            this.rotation += this.rotateSpeed;
            this.glow += this.glowSpeed;
            
            // 越界重置
            if (this.y > this.renderer.height + 50 || this.x < -50 || this.x > this.renderer.width + 50) {
                this.init();
            }
            
            this.drawCross(context, this.x, this.y, this.size, this.colorScheme, this.text);
        }
    };
    
    window.addEventListener('load', function() {
        RENDERER.init();
    });
})();
