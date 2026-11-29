export function counterGroup(){
    let count_list = []; //カウンタオブジェクトたちのカウント数を格納する配列
    return{
        newCounter:function(){
            //新たなカウンタオブジェクトが生成されると、count_listに要素を追加
            const c_num = count_list.length //カウンタオブジェクトを指す番号
            count_list.push(0);
            
            //countとresetを持つオブジェクトを返す
            return{
                count: function() {
                    return count_list[c_num]++; 
                },
                reset: function() {
                    return count_list[c_num] = 0; 
                }
            };
        },

        total:function(){
            let sum=0;
            //count_listに格納されている数を合計
            for(let i=0; i<count_list.length; i++){
                sum += count_list[i];
            }
            return sum;
        },

        average:function(){
            if(count_list.length === 0){
                throw new TypeError("error");
            }
            return this.total()/count_list.length;
        },

        variance:function(){
            if(count_list.length < 2){
                throw new TypeError("error");
            }
            let variance = 0;
            const ave = this.average();
            for(let i = 0; i<count_list.length; i++){
                variance += (count_list[i] - ave) ** 2;
            }
            variance /= count_list.length
            return variance;
        }
    }
    
}

/*
count_list:counterGroup()が呼び出される度、作成される
countとresetを持つカウンタオブジェクト:newCounter()が呼び出されるたびに、新たに生成される
c_num:newCounter()が呼び出されるたび(=カウンタオブジェクトが生成される度)に、新たに設定される。
各カウンタオブジェクトは異なるc_numを持つ。
*/