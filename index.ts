import { Context, Handler } from 'hydrooj';

declare module 'hydrooj' {
    interface UI {
        // 可以在这里声明UI相关的类型
    }
}

// 天梯赛2025排行榜处理器
class Ladder2025Handler extends Handler {
    async get() {
        // 直接渲染模板
        this.response.template = 'ladder_2025.html';
        this.response.body = {
            page_name: 'ladder_2025',
            page_title: '2025年中国民航大学程序设计天梯竞赛'
        };
    }
}

// 插件入口函数
export async function apply(ctx: Context) {
    // 注册路由：/board/2025 显示天梯赛排行榜
    ctx.Route('ladder_2025', '/board/2025', Ladder2025Handler);
    
    // 添加国际化支持
    ctx.i18n.load('zh', {
        'ladder_2025': '2025天梯赛排行榜'
    });
    
    ctx.i18n.load('en', {
        'ladder_2025': '2025 Ladder Competition'
    });
}
